import { Router } from 'express'
import { getDb } from '../database/migrate'

const router = Router()

router.get('/', (_req, res) => {
  const db = getDb()
  const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get()
  db.close()
  if (!settings) return res.status(404).json({ error: 'Settings not found' })

  const s = settings as any
  res.json({
    emailEnabled: Boolean(s.email_enabled),
    smsEnabled: Boolean(s.sms_enabled),
    pushEnabled: Boolean(s.push_enabled),
    daysBefore: s.days_before ? s.days_before.split(',').map(Number) : [7, 1],
    email: s.email,
    phone: s.phone,
    smtpHost: s.smtp_host,
    smtpPort: s.smtp_port,
    smtpUser: s.smtp_user,
    smtpFrom: s.smtp_from,
    twilioSid: s.twilio_sid ? '***' : null,
    twilioFrom: s.twilio_from
  })
})

router.put('/', (req, res) => {
  const db = getDb()
  const {
    emailEnabled,
    smsEnabled,
    pushEnabled,
    daysBefore,
    email,
    phone,
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPass,
    smtpFrom,
    twilioSid,
    twilioToken,
    twilioFrom,
    vapidPublicKey,
    vapidPrivateKey,
    vapidSubject
  } = req.body

  const daysBeforeStr = Array.isArray(daysBefore) ? daysBefore.join(',') : daysBefore

  db.prepare(`
    UPDATE settings SET
      email_enabled = ?,
      sms_enabled = ?,
      push_enabled = ?,
      days_before = ?,
      email = ?,
      phone = ?,
      smtp_host = ?,
      smtp_port = ?,
      smtp_user = ?,
      smtp_pass = COALESCE(?, smtp_pass),
      smtp_from = ?,
      twilio_sid = COALESCE(?, twilio_sid),
      twilio_token = COALESCE(?, twilio_token),
      twilio_from = ?,
      vapid_public_key = COALESCE(?, vapid_public_key),
      vapid_private_key = COALESCE(?, vapid_private_key),
      vapid_subject = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = 1
  `).run(
    emailEnabled ? 1 : 0,
    smsEnabled ? 1 : 0,
    pushEnabled ? 1 : 0,
    daysBeforeStr,
    email || null,
    phone || null,
    smtpHost || null,
    smtpPort || 587,
    smtpUser || null,
    smtpPass || null,
    smtpFrom || null,
    twilioSid || null,
    twilioToken || null,
    twilioFrom || null,
    vapidPublicKey || null,
    vapidPrivateKey || null,
    vapidSubject || null
  )

  const updated = db.prepare('SELECT * FROM settings WHERE id = 1').get()
  db.close()
  res.json(updated)
})

export { router as settingsRoutes }
