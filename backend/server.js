const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const bookingRoutes = require('./routes/bookingRoutes')

dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000

connectDB()

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://phantom-autocenter.vercel.app',
  'https://www.phantom-autocenter.vercel.app',
  'https://phantomautocenter.vercel.app',
  'https://www.phantomautocenter.vercel.app',
  'https://phantom-autocenterr.vercel.app',
  'https://www.phantom-autocenterr.vercel.app',
  'https://phantom-autocenter-pac.vercel.app',
  'https://www.phantom-autocenter-pac.vercel.app',
]

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  optionsSuccessStatus: 200,
}))
app.use(express.json())
app.use('/', bookingRoutes)

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload',
    })
  }

  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  })
})

app.get('/', (req, res) => {
  res.json({ message: 'Server is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
