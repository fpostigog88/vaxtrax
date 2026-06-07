import { Link } from 'react-router-dom'
import { Syringe, Calendar, Trash2 } from 'lucide-react'
import type { Pet } from '../types'
import { deletePet } from '../services/api'

export function PetCard({ pet, onDelete }: { pet: Pet; onDelete: () => void }) {
  const handleDelete = async () => {
    if (!confirm(`Delete ${pet.name}? This will also remove all vaccine records.`)) return
    try {
      await deletePet(pet.id)
      onDelete()
    } catch (err) {
      alert('Failed to delete pet')
    }
  }

  return (
    <div className="card relative group">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {pet.photoUrl ? (
            <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-2xl">🐾</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <Link to={`/pets/${pet.id}`} className="text-lg font-semibold text-gray-900 hover:text-sky-600 transition-colors">
            {pet.name}
          </Link>
          <p className="text-sm text-gray-500 capitalize">{pet.species} {pet.breed && `· ${pet.breed}`}</p>
          {pet.birthdate && (
            <p className="text-xs text-gray-400 mt-1">Born {new Date(pet.birthdate).toLocaleDateString()}</p>
          )}
        </div>
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-600 transition-all"
          title="Delete pet"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      <div className="flex gap-2 mt-4">
        <Link to={`/pets/${pet.id}`} className="btn-secondary text-sm flex items-center gap-1 flex-1 justify-center">
          <Syringe className="w-4 h-4" />
          Vaccines
        </Link>
        <Link to={`/pets/${pet.id}/add-vaccine`} className="btn-primary text-sm flex items-center gap-1 flex-1 justify-center">
          <Calendar className="w-4 h-4" />
          Add
        </Link>
      </div>
    </div>
  )
}
