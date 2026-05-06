import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import dotenv from 'dotenv'
import { logger } from './config/logger'
import { errorHandler } from './middleware/error-handler'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(compression())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Routes will be added here
// app.use('/api/auth', authRoutes)
// app.use('/api/services', servicesRoutes)
// etc.

// Error handler (must be last)
app.use(errorHandler)

app.listen(PORT, () => {
  logger.info(`🚀 Backend server running on port ${PORT}`)
})
