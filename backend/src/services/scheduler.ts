import cron from 'node-cron'
import { getDb } from '../database/migrate'
import { sendEmail } from './email'
import { sendSMS } from './sms'
import { sendPush } from './push'

export function startNotificationScheduler() {
  // Run every day at 9 AM
  cron.schedule('0 9 * * *', async () => {
    console.log('Running daily notification check...')
    await checkAndSendNotifications()
  })
  console.log('Notification scheduler configured for 9:00 AM daily')
}

export async function checkAndSendNotifications() {
  const db = getDb()
  const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get() as any
  if (!settings) {
    db.close()
    return
  }

  const daysBefore = settings.days_before ? settings.days_before.split(',').map(Number) : [7, 1]

  // Get vaccines with due dates in the notification window
  const vaccines = db.prepare(`
    SELECT v.*, p.name as pet_name
    FROM vaccines v
    JOIN pets p ON v.pet_id = p.id
    WHERE v.next_due IS NOT NULL
    AND v.next_due >= date('now')
    AND v.next_due <= date('now', '+' || (SELECT MAX(value) FROM json_each(?)) || ' days')
  `).all(JSON.stringify(daysBefore)) as any[]

  for (const v of vaccines) {
    const dueDate = new Date(v.next_due)
    const today = new Date()
    const daysUntil = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (daysBefore.includes(daysUntil)) {
      // Check if notification already sent
      const alreadySent = db.prepare(`
        SELECT COUNT(*) as count FROM notifications
        WHERE vaccine_id = ? AND type = ? AND status = 'sent'
        AND sent_at >= date('now', '-1 day')
      `).get(v.id, 'email') as any

      if (alreadySent.count > 0) continue

      const message = `Reminder: ${v.name} for ${v.pet_name} is due in ${daysUntil} day${daysUntil === 1 ? '' : 's'} (${v.next_due}).`

      if (settings.email_enabled && settings.email) {
        try {
          await sendEmail(settings.email, `Vaccine Due: ${v.name}`, message)
          db.prepare('INSERT INTO notifications (vaccine_id, type, status, sent_at) VALUES (?, ?, ?, ?)')
            .run(v.id, 'email', 'sent', new Date().toISOString())
        } catch (err) {
          console.error('Email failed:', err)
        }
      }

      if (settings.sms_enabled && settings.phone) {
        try {
          await sendSMS(settings.phone, message)
          db.prepare('INSERT INTO notifications (vaccine_id, type, status, sent_at) VALUES (?, ?, ?, ?)')
            .run(v.id, 'sms', 'sent', new Date().toISOString())
        } catch (err) {
          console.error('SMS failed:', err)
        }
      }

      if (settings.push_enabled) {
        try {
          await sendPush(message)
          db.prepare('INSERT INTO notifications (vaccine_id, type, status, sent_at) VALUES (?, ?, ?, ?)')
            .run(v.id, 'push', 'sent', new Date().toISOString())
        } catch (err) {
          console.error('Push failed:', err)
        }
      }
    }
  }

  db.close()
}
