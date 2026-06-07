import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Syringe, AlertTriangle } from 'lucide-react'
import { getPets, getVaccines } from '../services/api'
import { PetCard } from '../components/PetCard'
import { VaccineCard } from '../components/VaccineCard'
import type { Pet, Vaccine } from '../types'

export function HomePage() {
  const [pets, setPets] = useState<Pet[]>([])
  const [vaccines, setVaccines] = useState<Vaccine[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [petsData, vaccinesData] = await Promise.all([
        getPets(),
        getVaccines()
      ])
      setPets(petsData)
      setVaccines(vaccinesData)
    } catch (err) {
      console.error('Failed to load data', err)
    } finally {
      setLoading(false)
    }
  }

  const overdue = vaccines.filter(v => {
    if (!v.nextDue) return false
    return new Date(v.nextDue) < new Date()
  })

  const upcoming = vaccines.filter(v => {
    if (!v.nextDue) return false
    const days = Math.ceil((new Date(v.nextDue).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    return days >= 0 && days <= 30
  })

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Welcome to Vaxtrax</p>
        </div>
        <Link to="/pets" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Pet
        </Link>
      </div>

      {overdue.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
            <AlertTriangle className="w-5 h-5" />
            Overdue Vaccines ({overdue.length})
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {overdue.slice(0, 4).map(v => (
              <VaccineCard key={v.id} vaccine={v} />
            ))}
          </div>
        </div>
      )}

      {upcoming.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Syringe className="w-5 h-5 text-sky-500" />
            Upcoming (30 days)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {upcoming.slice(0, 4).map(v => (
              <VaccineCard key={v.id} vaccine={v} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Your Pets</h2>
        {pets.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-500 mb-4">No pets yet. Add your first pet to get started.</p>
            <Link to="/pets" className="btn-primary inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Pet
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pets.map(pet => (
              <PetCard key={pet.id} pet={pet} onDelete={loadData} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
