export interface Pet {
  id: number
  name: string
  species: string
  breed: string
  birthdate?: string
  photoUrl?: string
  createdAt: string
}

export interface Vaccine {
  id: number
  petId: number
  name: string
  dateGiven: string
  nextDue?: string
  lotNumber?: string
  vetName?: string
  notes?: string
  imageUrl?: string
  ocrConfidence?: number
  createdAt: string
}

export interface NotificationSettings {
  emailEnabled: boolean
  smsEnabled: boolean
  pushEnabled: boolean
  daysBefore: number[]
  email?: string
  phone?: string
}

export interface OCRResult {
  text: string
  confidence: number
  vaccineName?: string
  dateGiven?: string
  nextDue?: string
  lotNumber?: string
  vetName?: string
}

export interface ApiError {
  message: string
  code: string
}
