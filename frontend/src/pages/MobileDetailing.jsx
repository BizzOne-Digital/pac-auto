import './MobileDetailing.css'
import BookingForm from '../components/BookingForm'

function MobileDetailing() {
  return (
    <main className="booking-page">
      <section className="booking-hero" aria-label="Booking hero">
        <div className="booking-hero__bg" aria-hidden="true" />
        <div className="booking-hero__overlay" aria-hidden="true" />
        <div className="booking-hero__inner">
          <h1>Book Your Mobile Detailing Service</h1>
          <p>We come to your location – professional car care at your doorstep</p>
        </div>
      </section>

      <section className="booking-content" aria-label="Booking content">
        <div className="booking-content__inner">
          <BookingForm />
        </div>
      </section>
    </main>
  )
}

export default MobileDetailing
