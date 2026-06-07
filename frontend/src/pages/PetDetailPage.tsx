import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Plus, ArrowLeft, Calendar } from 'lucide-react'
import { getPet, getVaccines } from '../services/api'
import { VaccineCard } from '../components/VaccineCard'
import type { Pet, Vaccine } from '../types'

export function PetDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [pet, setPet] = useState<Pet | null>(null)
  const [vaccines, setVaccines] = useState<Vaccine[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    loadData()
  }, [id])

  const loadData = async () => {
    try {
      const [petData, vaccinesData] = await Promise.all([
        getPet(Number(id)),
        getVaccines(Number(id))
      ])
      setPet(petData)
      setVaccines(vaccinesData)
    } catch (err) {
      console.error('Failed to load pet data', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-500">Loading...</div>
  if (!pet) return <div className="text-center py-12 text-gray-500">Pet not found</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <Link to="/" className="hover:text-gray-900 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Home
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{pet.name}</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-sky-100 flex items-center justify-center overflow-hidden">
          {pet.photoUrl ? (
            <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl">🐾</span>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{pet.name}</h1>
          <p className="text-gray-500 capitalize">{pet.species} {pet.breed && `· ${pet.breed}`}</p>
          {pet.birthdate && <p className="text-sm text-gray-400">Born {new Date(pet.birthdate).toLocaleDateString()}</p>}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Vaccines ({vaccines.length})</h2>
        <Link to={`/pets/${pet.id}/add-vaccine`} className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Add Vaccine
        </Link>
      </div>

      {vaccines.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500 mb-4">No vaccines recorded yet.</p>
          <Link to={`/pets/${pet.id}/add-vaccine`} className="btn-primary inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add First Vaccine
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {vaccines.map(v => (
            <VaccineCard key={v.id} vaccine={v} />
          ))}
        </div>
      )}
    </div>
  )
}
