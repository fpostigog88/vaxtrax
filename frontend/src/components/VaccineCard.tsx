import { differenceInDays, parseISO, isPast } from 'date-fns'
import { Syringe, AlertCircle, CheckCircle } from 'lucide-react'
import type { Vaccine } from '../types'

export function VaccineCard({ vaccine }: { vaccine: Vaccine }) {
  const isOverdue = vaccine.nextDue ? isPast(parseISO(vaccine.nextDue)) : false
  const daysUntil = vaccine.nextDue
    ? differenceInDays(parseISO(vaccine.nextDue), new Date())
    : null

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isOverdue ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
            {isOverdue ? <AlertCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{vaccine.name}</h3>
            <p className="text-sm text-gray-500">Given {new Date(vaccine.dateGiven).toLocaleDateString()}</p>
          </div>
        </div>
        {vaccine.ocrConfidence !== undefined && (
          <span className={`text-xs px-2 py-1 rounded-full ${
            vaccine.ocrConfidence > 80 ? 'bg-green-100 text-green-700' :
            vaccine.ocrConfidence > 50 ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            OCR {vaccine.ocrConfidence}%
          </span>
        )}
      </div>
      <div className="mt-3 space-y-1 text-sm">
        {vaccine.nextDue && (
          <p className={isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}>
            {isOverdue ? `Overdue by ${Math.abs(daysUntil || 0)} days` : `Due in ${daysUntil} days`}
          </p>
        )}
        {vaccine.lotNumber && <p className="text-gray-500">Lot: {vaccine.lotNumber}</p>}
        {vaccine.vetName && <p className="text-gray-500">Vet: {vaccine.vetName}</p>}
        {vaccine.notes && <p className="text-gray-500 italic">{vaccine.notes}</p>}
      </div>
      {vaccine.imageUrl && (
        <img
          src={vaccine.imageUrl}
          alt="Vaccine document"
          className="mt-3 rounded-lg border border-gray-200 max-h-48 object-cover"
        />
      )}
    </div>
  )
}
