import nodemailer from 'nodemailer'
import { getDb } from '../database/migrate'

export async function sendEmail(to: string, subject: string, text: string) {
  const db = getDb()
  const settings = db.prepare('SELECT smtp_host, smtp_port, smtp_user, smtp_pass, smtp_from FROM settings WHERE id = 1').get() as any
  db.close()

  if (!settings || !settings.smtp_host) {
    throw new Error('SMTP not configured')
  }

  const transporter = nodemailer.createTransport({
    host: settings.smtp_host,
    port: settings.smtp_port || 587,
    secure: false,
    auth: {
      user: settings.smtp_user,
      pass: settings.smtp_pass
    }
  })

  await transporter.sendMail({
    from: settings.smtp_from || 'vaxtrax@localhost',
    to,
    subject,
    text
  })
}
