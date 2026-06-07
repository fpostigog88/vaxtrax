import webPush from 'web-push'
import { getDb } from '../database/migrate'

export async function sendPush(message: string) {
  const db = getDb()
  const settings = db.prepare('SELECT vapid_public_key, vapid_private_key, vapid_subject FROM settings WHERE id = 1').get() as any
  const subscriptions = db.prepare('SELECT * FROM push_subscriptions').all() as any[]
  db.close()

  if (!settings || !settings.vapid_private_key) {
    throw new Error('VAPID not configured')
  }

  webPush.setVapidDetails(
    settings.vapid_subject || 'mailto:vaxtrax@localhost',
    settings.vapid_public_key,
    settings.vapid_private_key
  )

  const payload = JSON.stringify({
    title: 'Vaxtrax Reminder',
    body: message,
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png'
  })

  for (const sub of subscriptions) {
    try {
      await webPush.sendNotification({
        endpoint: sub.endpoint,
        keys: {
          p256dh: sub.p256dh,
          auth: sub.auth
        }
      }, payload)
    } catch (err) {
      console.error('Push failed for subscription:', sub.endpoint, err)
    }
  }
}
