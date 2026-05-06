const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI

let cached = global.mongoose

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null }
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    }

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose
    })
  }

  cached.conn = await cached.promise
  return cached.conn
}

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    carModel: { type: String, required: true },
    selectedPackage: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
  },
  { timestamps: true }
)

const Booking = mongoose.models.Booking || mongoose.model('Booking', bookingSchema)

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    })
  }

  try {
    await connectDB()

    const { name, phone, address, carModel, selectedPackage, date, time } = req.body

    const fields = { name, phone, address, carModel, selectedPackage, date, time }

    for (const [key, value] of Object.entries(fields)) {
      if (!value || String(value).trim() === '') {
        return res.status(400).json({
          success: false,
          message: `${key} is required`,
        })
      }
    }

    if (String(phone).trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Phone should be at least 10 characters',
      })
    }

    const bookingData = {
      name: String(name).trim(),
      phone: String(phone).trim(),
      address: String(address).trim(),
      carModel: String(carModel).trim(),
      selectedPackage: String(selectedPackage).trim(),
      date: String(date).trim(),
      time: String(time).trim(),
    }

    await Booking.create(bookingData)

    return res.status(201).json({
      success: true,
      message: 'Booking created successfully',
    })
  } catch (error) {
    console.error('Create booking error:', error.message)
    return res.status(500).json({
      success: false,
      message: `Error: ${error.message}`,
    })
  }
}
