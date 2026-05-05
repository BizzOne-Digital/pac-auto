const Booking = require('../models/Booking')
const mongoose = require('mongoose')

const createBooking = async (req, res) => {
  try {
    console.log('[/booking] Incoming payload:', req.body)
    console.log('[/booking] Booking model name:', Booking.modelName)

    const {
      name,
      phone,
      address,
      carModel,
      selectedPackage,
      date,
      time,
    } = req.body

    const fields = { name, phone, address, carModel, selectedPackage, date, time }

    for (const [key, value] of Object.entries(fields)) {
      if (!value || String(value).trim() === '') {
        console.log(`[/booking] Validation failed: missing field "${key}"`)
        return res.status(400).json({
          success: false,
          message: `${key} is required`,
        })
      }
    }

    if (String(phone).trim().length < 10) {
      console.log('[/booking] Validation failed: phone length is less than 10')
      return res.status(400).json({
        success: false,
        message: 'Phone should be at least 10 characters',
      })
    }

    const connectionState = mongoose.connection.readyState
    console.log('[/booking] Mongoose connection readyState:', connectionState)

    if (connectionState !== 1) {
      console.log('[/booking] DB check failed: MongoDB connection is not active')
      throw new Error('MongoDB connection is not active')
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

    console.log('[/booking] Saving booking to MongoDB:', bookingData)
    await Booking.create(bookingData)
    console.log('[/booking] Booking saved successfully')

    return res.status(201).json({
      success: true,
      message: 'Booking created successfully',
    })
  } catch (error) {
    console.error('[/booking] Create booking error message:', error.message)
    console.error('[/booking] Create booking error stack:', error.stack)
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    })
  }
}

module.exports = { createBooking }
