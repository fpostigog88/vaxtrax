import axios from 'axios'
import type { Pet, Vaccine, OCRResult, NotificationSettings } from '../types'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Pets
export const getPets = () => api.get<Pet[]>('/pets').then(r => r.data)
export const getPet = (id: number) => api.get<Pet>(`/pets/${id}`).then(r => r.data)
export const createPet = (data: FormData) => api.post<Pet>('/pets', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
}).then(r => r.data)
export const deletePet = (id: number) => api.delete(`/pets/${id}`)

// Vaccines
export const getVaccines = (petId?: number) => {
  const params = petId ? `?petId=${petId}` : ''
  return api.get<Vaccine[]>(`/vaccines${params}`).then(r => r.data)
}
export const getVaccine = (id: number) => api.get<Vaccine>(`/vaccines/${id}`).then(r => r.data)
export const createVaccine = (data: FormData) => api.post<Vaccine>('/vaccines', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
}).then(r => r.data)
export const deleteVaccine = (id: number) => api.delete(`/vaccines/${id}`)

// OCR
export const scanImage = (file: File) => {
  const form = new FormData()
  form.append('image', file)
  return api.post<OCRResult>('/ocr', form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(r => r.data)
}

// Calendar
export const exportCalendar = (petId?: number) => {
  const params = petId ? `?petId=${petId}` : ''
  return api.get(`/calendar/export${params}`, { responseType: 'blob' })
}

// Settings
export const getSettings = () => api.get<NotificationSettings>('/settings').then(r => r.data)
export const updateSettings = (settings: Partial<NotificationSettings>) => 
  api.put<NotificationSettings>('/settings', settings).then(r => r.data)

// Push subscription
export const subscribePush = (subscription: PushSubscriptionJSON) =>
  api.post('/push/subscribe', subscription).then(r => r.data)

export default api
