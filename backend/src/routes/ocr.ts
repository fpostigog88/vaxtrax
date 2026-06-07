import { Router } from 'express'
import Tesseract from 'tesseract.js'
import { upload } from '../middleware/upload'

const router = Router()

router.post('/', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded' })
  }

  try {
    const result = await Tesseract.recognize(req.file.path, 'eng', {
      logger: () => {}
    })

    const text = result.data.text
    const confidence = result.data.confidence

    // Simple regex extraction for common vaccine fields
    const vaccineName = extractVaccineName(text)
    const dateGiven = extractDate(text, /date\s*(?:of\s*)?(?:administration|given|vaccination)[:\s]*([\d/\-.]+)/i)
    const nextDue = extractDate(text, /(?:next|due|booster|revaccination)[:\s]*([\d/\-.]+)/i)
    const lotNumber = extractField(text, /(?:lot|batch|serial)\s*(?:#|no|number)[:\s]*([\w\-]+)/i)
    const vetName = extractField(text, /(?:veterinarian|vet|dr|doctor)[:\s]*([\w\s.]+)/i)

    res.json({
      text,
      confidence,
      vaccineName,
      dateGiven,
      nextDue,
      lotNumber,
      vetName
    })
  } catch (err) {
    console.error('OCR error:', err)
    res.status(500).json({ error: 'OCR processing failed', message: (err as Error).message })
  }
})

function extractVaccineName(text: string): string | undefined {
  const commonVaccines = [
    'rabies', 'distemper', 'parvovirus', 'adenovirus', 'hepatitis',
    'leptospirosis', 'bordetella', 'lyme', 'influenza', 'coronavirus',
    'feline leukemia', 'felv', 'fiv', 'calicivirus', 'herpesvirus',
    'panleukopenia', 'feline infectious peritonitis', 'fip'
  ]
  const lower = text.toLowerCase()
  for (const v of commonVaccines) {
    if (lower.includes(v)) {
      return v.charAt(0).toUpperCase() + v.slice(1)
    }
  }
  return undefined
}

function extractDate(text: string, regex: RegExp): string | undefined {
  const match = text.match(regex)
  if (match) {
    const parsed = new Date(match[1])
    if (!isNaN(parsed.getTime())) {
      return parsed.toISOString().split('T')[0]
    }
  }
  return undefined
}

function extractField(text: string, regex: RegExp): string | undefined {
  const match = text.match(regex)
  return match ? match[1].trim() : undefined
}

export { router as ocrRoutes }
