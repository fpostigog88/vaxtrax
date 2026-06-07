import { Router } from 'express'
import { getDb } from '../database/migrate'
import { upload } from '../middleware/upload'

const router = Router()

router.get('/', (req, res) => {
  const db = getDb()
  const petId = req.query.petId
  const query = petId
    ? 'SELECT * FROM vaccines WHERE pet_id = ? ORDER BY date_given DESC'
    : 'SELECT * FROM vaccines ORDER BY date_given DESC'
  const vaccines = petId
    ? db.prepare(query).all(petId)
    : db.prepare(query).all()
  db.close()
  res.json(vaccines)
})

router.get('/:id', (req, res) => {
  const db = getDb()
  const vaccine = db.prepare('SELECT * FROM vaccines WHERE id = ?').get(req.params.id)
  db.close()
  if (!vaccine) return res.status(404).json({ error: 'Vaccine not found' })
  res.json(vaccine)
})

router.post('/', upload.single('image'), (req, res) => {
  const db = getDb()
  const { petId, name, dateGiven, nextDue, lotNumber, vetName, notes, ocrConfidence } = req.body
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null

  const result = db.prepare(
    'INSERT INTO vaccines (pet_id, name, date_given, next_due, lot_number, vet_name, notes, image_url, ocr_confidence) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(
    petId,
    name,
    dateGiven,
    nextDue || null,
    lotNumber || null,
    vetName || null,
    notes || null,
    imageUrl,
    ocrConfidence ? parseFloat(ocrConfidence) : null
  )

  const vaccine = db.prepare('SELECT * FROM vaccines WHERE id = ?').get(result.lastInsertRowid)
  db.close()
  res.status(201).json(vaccine)
})

router.delete('/:id', (req, res) => {
  const db = getDb()
  db.prepare('DELETE FROM vaccines WHERE id = ?').run(req.params.id)
  db.close()
  res.status(204).send()
})

export { router as vaccineRoutes }
