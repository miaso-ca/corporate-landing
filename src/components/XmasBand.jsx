import { setPreselect } from '../lib/preselect.js'
import macaronsPhoto from '../assets/photos/xmas-macarons-band.webp'
import './XmasBand.css'

// Both pieces render only in the ?campaign=xmas variant (see App.jsx):
// the festive offer band under the first screen, then the heading that
// leads into the regular catering cards.
//
// Package contents as confirmed by the client (Olha): $55/guest, minimum 25.
const POINTS = [
  '$55 per guest',
  '8 dishes from our catering menu — or 6 dishes + mocktails',
  'From 25 guests',
  'Any event date — even in January',
  'Delivery and setup across Toronto & the GTA',
]

export default function XmasBand() {
  return (
    <>
      <section className="xmas-band" aria-label="Holiday Corporate Package">
        <div className="xmas-band__inner">
          <div className="xmas-band__package">
            <h2 className="xmas-band__title">Holiday Corporate&nbsp;Package</h2>
            <ul className="xmas-band__list">
              {POINTS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a
              className="xmas-band__cta"
              href="#quote"
              onClick={() => setPreselect({ eventType: 'Holiday Party' })}
            >
              Get the holiday offer
            </a>
          </div>
          <div className="xmas-band__gift">
            <img src={macaronsPhoto} alt="Macarons printed with a company logo" loading="lazy" />
            <div>
              <h3 className="xmas-band__gift-title">A sweet gift for your team</h3>
              <p>
                Book by December&nbsp;20 and we&rsquo;ll add macarons with your company
                logo&nbsp;— on&nbsp;us.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="xmas-bridge">
        <h2>Planning something different? Explore all our catering options</h2>
      </div>
    </>
  )
}
