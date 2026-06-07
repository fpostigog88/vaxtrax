import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PetCard } from '../components/PetCard'
import { getPets, createPet } from '../services/api'
import type { Pet } from '../types'

export function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)

  const loadPets = async () => {
    const data = await getPets()
    setPets(data)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const formData = new FormData(form)
    try {
      await createPet(formData)
      form.reset()
      setShowForm(false)
      loadPets()
    } catch (err) {
      alert('Failed to create pet')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Your Pets</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          {showForm ? 'Cancel' : 'Add Pet'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card space-y-4">
          <h2 className="text-lg font-semibold">Add New Pet</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Name *</label>
              <input name="name" required className="input" placeholder="Buddy" />
            </div>
            <div>
              <label className="label">Species *</label>
              <select name="species" required className="input">
                <option value="">Select...</option>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="rabbit">Rabbit</option>
                <option value="bird">Bird</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="label">Breed</label>
              <input name="breed" className="input" placeholder="Golden Retriever" />
            </div>
            <div>
              <label className="label">Birthdate</label>
              <input name="birthdate" type="date" className="input" />
            </div>
          </div>
          <div>
            <label className="label">Photo</label>
            <input name="photo" type="file" accept="image/*" className="input py-1" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
            {loading ? 'Saving...' : 'Save Pet'}
          </button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pets.map(pet => (
          <PetCard key={pet.id} pet={pet} onDelete={loadPets} />
        ))}
      </div>
    </div>
  )
}
