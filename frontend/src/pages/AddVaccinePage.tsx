import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Syringe } from 'lucide-react'
import { OCRUpload } from '../components/OCRUpload'
import { createVaccine } from '../services/api'
import type { OCRResult } from '../types'

export function AddVaccinePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null)
  const [useOcr, setUseOcr] = useState(false)

  const handleOcrResult = (result: OCRResult) => {
    setOcrResult(result)
    setUseOcr(true)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!id) return
    setLoading(true)
    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('petId', id)
    try {
      await createVaccine(formData)
      navigate(`/pets/${id}`)
    } catch (err) {
      alert('Failed to save vaccine')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <Link to={`/pets/${id}`} className="hover:text-gray-900 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <Syringe className="w-6 h-6 text-sky-500" />
        Add Vaccine
      </h1>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setUseOcr(false)}
          className={`px-3 py-1 rounded-lg text-sm font-medium ${!useOcr ? 'bg-sky-100 text-sky-700' : 'bg-gray-100 text-gray-600'}`}
        >
          Manual Entry
        </button>
        <button
          onClick={() => setUseOcr(true)}
          className={`px-3 py-1 rounded-lg text-sm font-medium ${useOcr ? 'bg-sky-100 text-sky-700' : 'bg-gray-100 text-gray-600'}`}
        >
          Photo / OCR
        </button>
      </div>

      {useOcr && (
        <div className="card">
          <OCRUpload onResult={handleOcrResult} />
          {ocrResult && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm font-medium text-green-800 mb-1">OCR Result (confidence: {ocrResult.confidence}%)</p>
              <p className="text-sm text-green-700">{ocrResult.text}</p>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Vaccine Name *</label>
            <input
              name="name"
              required
              className="input"
              placeholder="Rabies"
              defaultValue={ocrResult?.vaccineName || ''}
            />
          </div>
          <div>
            <label className="label">Date Given *</label>
            <input
              name="dateGiven"
              type="date"
              required
              className="input"
              defaultValue={ocrResult?.dateGiven || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="label">Next Due Date</label>
            <input
              name="nextDue"
              type="date"
              className="input"
              defaultValue={ocrResult?.nextDue || ''}
            />
          </div>
          <div>
            <label className="label">Lot Number</label>
            <input
              name="lotNumber"
              className="input"
              placeholder="ABC123"
              defaultValue={ocrResult?.lotNumber || ''}
            />
          </div>
          <div>
            <label className="label">Veterinarian</label>
            <input
              name="vetName"
              className="input"
              placeholder="Dr. Smith"
              defaultValue={ocrResult?.vetName || ''}
            />
          </div>
          <div>
            <label className="label">Document Photo</label>
            <input name="image" type="file" accept="image/*" className="input py-1" />
          </div>
        </div>
        <div>
          <label className="label">Notes</label>
          <textarea name="notes" className="input h-24" placeholder="Any additional notes..." />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Saving...' : 'Save Vaccine'}
        </button>
      </form>
    </div>
  )
}
