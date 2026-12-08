import { setPreselect } from '../lib/preselect.js'
import './XmasOffer.css'

// Rendered only in the ?campaign=xmas variant (see App.jsx).
export default function XmasOffer() {
  return (
    <section className="xmas-offer" aria-label="Holiday offer">
      <div className="xmas-offer__card">
        <div className="xmas-offer__text">
          <span className="xmas-offer__label">Holiday offer</span>
          <h2 className="xmas-offer__title">$55 per guest</h2>
          <p className="xmas-offer__gift">
            + macarons with your company logo as a gift
          </p>
        </div>
        <a
          className="xmas-offer__cta"
          href="#quote"
          onClick={() => setPreselect({ eventType: 'Holiday Party' })}
        >
          Book your holiday party
        </a>
      </div>
    </section>
  )
}
