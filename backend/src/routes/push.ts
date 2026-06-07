import { Router } from 'express'
import { getDb } from '../database/migrate'

const router = Router()

router.post('/subscribe', (req, res) => {
  const { endpoint, keys } = req.body
  if (!endpoint || !keys?.p256dh || !keys?.auth) {
    return res.status(400).json({ error: 'Invalid subscription' })
  }

  const db = getDb()
  db.prepare(
    'INSERT OR REPLACE INTO push_subscriptions (endpoint, p256dh, auth) VALUES (?, ?, ?)'
  ).run(endpoint, keys.p256dh, keys.auth)
  db.close()
  res.json({ success: true })
})

export { router as pushRoutes }
