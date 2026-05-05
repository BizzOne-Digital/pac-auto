import { useMemo, useState } from 'react'
import './Customizations.css'
import customizations from '../data/customizations'

function Customizations() {
  const initialId = customizations?.[0]?.id ?? null
  const [activeId, setActiveId] = useState(initialId)

  const active = useMemo(
    () => customizations.find((item) => item.id === activeId) ?? customizations[0],
    [activeId],
  )

  const activeImage = active?.image ? encodeURI(active.image) : null

  return (
    <main className="customizations-page">
      <section className="customizations-hero" aria-label="Customizations hero">
        <div className="customizations-hero__bg" aria-hidden="true" />
        <div className="customizations-hero__overlay" aria-hidden="true" />
        <div className="customizations-hero__inner">
          <h1>Luxury Car Customizations</h1>
          <p>Transform Your Vehicle Into a Masterpiece</p>
        </div>
      </section>

      <section className="customizations-featured" aria-label="Featured customization">
        <div className="customizations-featured__inner">
          <div className="customizations-featured__layout">
            <div className="featured-panel">
              <div className="featured-panel__frame">
                {activeImage ? (
                  <img
                    className="featured-panel__img"
                    src={activeImage}
                    alt={active?.title ?? 'Customization'}
                    loading="lazy"
                  />
                ) : null}
                <div className="featured-panel__overlay" aria-hidden="true" />
                <div className="featured-panel__meta">
                  <div className="featured-panel__pill">Featured</div>
                  <h2>{active?.title}</h2>
                  <p>{active?.description}</p>
                </div>
              </div>
            </div>

            <div className="featured-list" aria-label="Customization services list" role="list">
              {customizations.map((item) => {
                const isActive = item.id === activeId
                const itemImage = item.image ? encodeURI(item.image) : ''

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`featured-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                    role="listitem"
                  >
                    <div className="featured-item__thumb" aria-hidden="true">
                      <img src={itemImage} alt="" loading="lazy" />
                    </div>
                    <div className="featured-item__body">
                      <div className="featured-item__title">{item.title}</div>
                      <div className="featured-item__desc">{item.description}</div>
                    </div>
                    <div className="featured-item__chev" aria-hidden="true">
                      <span />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="customizations-grid-section" aria-label="All customizations">
        <div className="customizations-grid-section__inner">
          <header className="customizations-grid-section__head">
            <h2>Customization Gallery</h2>
            <p>Explore premium upgrades designed to elevate every detail.</p>
          </header>

          <div className="customizations-grid">
            {customizations.map((item) => {
              const isActive = item.id === activeId
              const itemImage = item.image ? encodeURI(item.image) : ''

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`customization-tile ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <div className="customization-tile__media" aria-hidden="true">
                    <img src={itemImage} alt="" loading="lazy" />
                  </div>
                  <div className="customization-tile__body">
                    <div className="customization-tile__title">{item.title}</div>
                    <div className="customization-tile__desc">{item.description}</div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Customizations
