import { useState } from 'react'

const CONSENT_KEY = 'consent'

export default function ConsentBanner() {
  const [consent] = useState(() => localStorage.getItem(CONSENT_KEY))

  function choose(value: boolean) {
    localStorage.setItem(CONSENT_KEY, String(value))
    window.location.reload()
  }

  return (
    <>
      <footer style={{ maxWidth: 560, margin: '0 auto', padding: '16px 16px 150px' }}>
        <a href="./viikko6/">Viikko 6 – Cloudflare Web Analytics</a>
        {' · '}
        <button className="link" onClick={() => {
          localStorage.removeItem(CONSENT_KEY)
          window.location.reload()
        }}>Analytiikka-asetukset</button>
      </footer>
      {consent !== 'true' && consent !== 'false' && (
        <section aria-label="Analytiikkasuostumus" style={{
          position: 'fixed', bottom: 0, left: 0, right: 0,
          padding: '1rem', background: '#fff', borderTop: '1px solid #ccc',
          boxShadow: '0 -2px 12px #0001', zIndex: 1000,
        }}>
          <div style={{ maxWidth: 760, margin: 'auto' }}>
            <strong>Analytiikka ja yksityisyys</strong>
            <p style={{ margin: '0.5rem 0' }}>
              Sovellus voi käyttää Cloudflare Web Analyticsia kävijämäärien ja
              teknisen suorituskyvyn arviointiin. Voit käyttää peliä myös ilman analytiikkaa.
            </p>
            <button onClick={() => choose(true)}>Hyväksy analytiikka</button>
            <button className="secondary" onClick={() => choose(false)}>Hylkää</button>
          </div>
        </section>
      )}
    </>
  )
}
