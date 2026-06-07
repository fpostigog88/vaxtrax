import twilio from 'twilio'
import { getDb } from '../database/migrate'

export async function sendSMS(to: string, body: string) {
  const db = getDb()
  const settings = db.prepare('SELECT twilio_sid, twilio_token, twilio_from FROM settings WHERE id = 1').get() as any
  db.close()

  if (!settings || !settings.twilio_sid) {
    throw new Error('Twilio not configured')
  }

  const client = twilio(settings.twilio_sid, settings.twilio_token)
  await client.messages.create({
    body,
    from: settings.twilio_from,
    to
  })
}
