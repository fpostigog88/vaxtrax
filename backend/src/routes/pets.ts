import { Router } from 'express'
import { getDb } from '../database/migrate'
import { upload } from '../middleware/upload'

const router = Router()

router.get('/', (_req, res) => {
  const db = getDb()
  const pets = db.prepare('SELECT * FROM pets ORDER BY created_at DESC').all()
  db.close()
  res.json(pets)
})

router.get('/:id', (req, res) => {
  const db = getDb()
  const pet = db.prepare('SELECT * FROM pets WHERE id = ?').get(req.params.id)
  db.close()
  if (!pet) return res.status(404).json({ error: 'Pet not found' })
  res.json(pet)
})

router.post('/', upload.single('photo'), (req, res) => {
  const db = getDb()
  const { name, species, breed, birthdate } = req.body
  const photoUrl = req.file ? `/uploads/${req.file.filename}` : null

  const result = db.prepare(
    'INSERT INTO pets (name, species, breed, birthdate, photo_url) VALUES (?, ?, ?, ?, ?)'
  ).run(name, species, breed || null, birthdate || null, photoUrl)

  const pet = db.prepare('SELECT * FROM pets WHERE id = ?').get(result.lastInsertRowid)
  db.close()
  res.status(201).json(pet)
})

router.delete('/:id', (req, res) => {
  const db = getDb()
  db.prepare('DELETE FROM pets WHERE id = ?').run(req.params.id)
  db.close()
  res.status(204).send()
})

export { router as petRoutes }
