import { useState } from 'react'
import { FiPlus, FiMinus } from 'react-icons/fi'
import './FAQ.css'

const faqData = [
  {
    id: 1,
    question: 'Do you provide mobile detailing at home?',
    answer: 'Yes, our team comes directly to your location with all necessary equipment.',
  },
  {
    id: 2,
    question: 'How long does a detailing service take?',
    answer: 'Depending on the package, it can take between 1.5 to 4 hours.',
  },
  {
    id: 3,
    question: 'Which areas do you serve?',
    answer: 'We currently operate within your city and nearby areas.',
  },
  {
    id: 4,
    question: 'What products do you use?',
    answer: 'We use premium, professional-grade detailing products for best results.',
  },
  {
    id: 5,
    question: 'Do I need to provide water or electricity?',
    answer: 'No, our mobile unit is fully equipped.',
  },
  {
    id: 6,
    question: 'Can I reschedule my booking?',
    answer: 'Yes, you can reschedule by contacting us in advance.',
  },
]

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? 'is-open' : ''}`}>
      <button
        type="button"
        className="faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="faq-question__text">{item.question}</span>
        <span className="faq-icon" aria-hidden="true">
          {isOpen ? <FiMinus size={20} /> : <FiPlus size={20} />}
        </span>
      </button>
      <div className="faq-answer-wrapper">
        <div className="faq-answer">
          <p>{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

function FAQ() {
  const [openId, setOpenId] = useState(null)

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <main className="faq-page">
      <section className="faq-hero" aria-label="FAQ hero">
        <div className="faq-hero__bg" aria-hidden="true" />
        <div className="faq-hero__inner">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know before booking our services</p>
        </div>
      </section>

      <section className="faq-content" aria-label="FAQ content">
        <div className="faq-content__inner">
          <div className="faq-list">
            {faqData.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default FAQ
