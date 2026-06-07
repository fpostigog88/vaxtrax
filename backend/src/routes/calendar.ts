import { Router } from 'express'
import { getDb } from '../database/migrate'

const router = Router()

router.get('/export', (req, res) => {
  const db = getDb()
  const petId = req.query.petId
  const query = petId
    ? 'SELECT v.*, p.name as pet_name FROM vaccines v JOIN pets p ON v.pet_id = p.id WHERE v.pet_id = ? AND v.next_due IS NOT NULL'
    : 'SELECT v.*, p.name as pet_name FROM vaccines v JOIN pets p ON v.pet_id = p.id WHERE v.next_due IS NOT NULL'
  const vaccines = petId ? db.prepare(query).all(petId) : db.prepare(query).all()
  db.close()

  const events = (vaccines as any[]).map(v => ({
    title: `${v.name} - ${v.pet_name}`,
    start: v.next_due,
    description: `Vaccine: ${v.name}\nPet: ${v.pet_name}\nLot: ${v.lot_number || 'N/A'}\nVet: ${v.vet_name || 'N/A'}`
  }))

  const ics = generateICS(events)
  res.setHeader('Content-Type', 'text/calendar')
  res.setHeader('Content-Disposition', 'attachment; filename="vaxtrax.ics"')
  res.send(ics)
})

function generateICS(events: { title: string; start: string; description: string }[]) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vaxtrax//Pet Vaccine Tracker//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ]

  for (const e of events) {
    const date = e.start.replace(/-/g, '')
    const uid = `vaxtrax-${date}-${Math.random().toString(36).substr(2, 9)}@vaxtrax.local`
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${formatDateTime(new Date())}`,
      `DTSTART;VALUE=DATE:${date}`,
      `SUMMARY:${escapeICS(e.title)}`,
      `DESCRIPTION:${escapeICS(e.description)}`,
      'END:VEVENT'
    )
  }

  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

function formatDateTime(date: Date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\..*/, '') + 'Z'
}

function escapeICS(str: string) {
  return str.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

export { router as calendarRoutes }
