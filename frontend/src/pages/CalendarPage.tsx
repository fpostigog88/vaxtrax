import { useEffect, useState } from 'react'
import { Calendar, Download, ArrowLeft } from 'lucide-react'
import { getVaccines, exportCalendar } from '../services/api'
import type { Vaccine } from '../types'

export function CalendarPage() {
  const [vaccines, setVaccines] = useState<Vaccine[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVaccines()
  }, [])

  const loadVaccines = async () => {
    try {
      const data = await getVaccines()
      setVaccines(data.filter(v => v.nextDue))
    } catch (err) {
      console.error('Failed to load vaccines', err)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    try {
      const response = await exportCalendar()
      const blob = new Blob([response.data], { type: 'text/calendar' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'vaxtrax-calendar.ics'
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      alert('Export failed')
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-sky-500" />
            Calendar
          </h1>
          <p className="text-gray-500">Upcoming vaccine due dates</p>
        </div>
        <button onClick={handleExport} className="btn-secondary flex items-center gap-2 text-sm">
          <Download className="w-4 h-4" />
          Export .ics
        </button>
      </div>

      <div className="space-y-3">
        {vaccines.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">No upcoming vaccines with due dates.</div>
        ) : (
          vaccines
            .sort((a, b) => new Date(a.nextDue!).getTime() - new Date(b.nextDue!).getTime())
            .map(v => {
              const isOverdue = new Date(v.nextDue!) < new Date()
              return (
                <div key={v.id} className={`card flex items-center gap-4 ${isOverdue ? 'border-red-300 bg-red-50' : ''}`}>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm ${
                    isOverdue ? 'bg-red-200 text-red-700' : 'bg-sky-100 text-sky-700'
                  }`}>
                    {new Date(v.nextDue!).getDate()}
                    <br />
                    <span className="text-xs font-normal">
                      {new Date(v.nextDue!).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{v.name}</h3>
                    <p className="text-sm text-gray-500">Pet ID: {v.petId}</p>
                  </div>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    isOverdue ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {isOverdue ? 'Overdue' : 'Upcoming'}
                  </span>
                </div>
              )
            })
        )}
      </div>
    </div>
  )
}
