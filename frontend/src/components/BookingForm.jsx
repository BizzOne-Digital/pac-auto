import { useState } from 'react'
import { createBooking } from '../api/booking'

function BookingForm({ selectedPackage }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    carModel: '',
    date: '',
    time: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSuccess('')
    setError('')

    const hasEmptyField = Object.values(formData).some(
      (value) => value.trim() === '',
    )

    if (hasEmptyField) {
      setError('All fields are required.')
      return
    }

    if (!selectedPackage) {
      setError('Please select a package.')
      return
    }

    if (String(formData.phone).trim().length < 10) {
      setError('Phone should be at least 10 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await createBooking({ ...formData, selectedPackage })
      setSuccess(response.message || 'Booking created successfully')
      setFormData({
        name: '',
        phone: '',
        address: '',
        carModel: '',
        date: '',
        time: '',
      })
    } catch (apiError) {
      setError(apiError.message || 'Failed to create booking.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="booking-form-section" aria-label="Booking form">
      <div className="booking-form-card">
        <header className="booking-form-card__head">
          <h2>Booking Details</h2>
          <p>
            Selected package:{' '}
            <span className="booking-form-card__package">
              {selectedPackage || 'None'}
            </span>
          </p>
        </header>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="booking-form__row booking-form__row--two">
            <label className="booking-field">
              <span>Full Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </label>

            <label className="booking-field">
              <span>Phone Number</span>
              <input
                type="tel"
                name="phone"
                placeholder="03xx-xxxxxxx"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </label>
          </div>

          <label className="booking-field">
            <span>Address</span>
            <input
              type="text"
              name="address"
              placeholder="Your full address (for mobile service)"
              value={formData.address}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </label>

          <label className="booking-field">
            <span>Car Model</span>
            <input
              type="text"
              name="carModel"
              placeholder="e.g. Audi A4, BMW 3 Series"
              value={formData.carModel}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </label>

          <div className="booking-form__row booking-form__row--three">
            <label className="booking-field">
              <span>Date</span>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </label>

            <label className="booking-field">
              <span>Time</span>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </label>

            <div className="booking-field booking-field--fake">
              <span>Status</span>
              <div className="booking-field__status">
                {loading ? 'Submitting…' : 'Ready'}
              </div>
            </div>
          </div>

          {error ? <div className="booking-alert booking-alert--error">{error}</div> : null}
          {success ? (
            <div className="booking-alert booking-alert--success">{success}</div>
          ) : null}

          <button
            type="submit"
            className="booking-submit"
            disabled={loading}
          >
            {loading ? 'Submitting…' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default BookingForm
