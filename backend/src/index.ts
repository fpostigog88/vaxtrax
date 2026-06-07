import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import { petRoutes } from './routes/pets'
import { vaccineRoutes } from './routes/vaccines'
import { ocrRoutes } from './routes/ocr'
import { calendarRoutes } from './routes/calendar'
import { settingsRoutes } from './routes/settings'
import { pushRoutes } from './routes/push'
import { initDatabase } from './database/migrate'
import { startNotificationScheduler } from './services/scheduler'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '../../uploads')

// Middleware
app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(UPLOAD_DIR))

// Routes
app.use('/api/pets', petRoutes)
app.use('/api/vaccines', vaccineRoutes)
app.use('/api/ocr', ocrRoutes)
app.use('/api/calendar', calendarRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/push', pushRoutes)

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error', message: err.message })
})

// Start server
async function start() {
  try {
    await initDatabase()
    console.log('Database initialized')
    
    startNotificationScheduler()
    console.log('Notification scheduler started')
    
    app.listen(PORT, () => {
      console.log(`Vaxtrax API running on port ${PORT}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err)
    process.exit(1)
  }
}

start()
