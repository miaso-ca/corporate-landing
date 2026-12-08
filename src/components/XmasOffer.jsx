import { setPreselect } from '../lib/preselect.js'
import './XmasOffer.css'

// Rendered only in the ?campaign=xmas variant (see App.jsx). Terms come
// from the client (Olha): $55/guest holiday package, 20-guest minimum,
// any event date, macarons gift for bookings made by December 20.
export default function XmasOffer() {
  return (
    <section className="xmas-offer" aria-label="Holiday Corporate Package">
      <div className="xmas-offer__card">
        <div className="xmas-offer__text">
          <span className="xmas-offer__label">Holiday Corporate Package</span>
          <h2 className="xmas-offer__title">$55 / guest</h2>
          <p className="xmas-offer__meta">
            <span>Minimum 20&nbsp;guests</span>
            <span>Any event date, even in&nbsp;January</span>
          </p>
          <p className="xmas-offer__gift">
            Book your holiday party by December&nbsp;20 and get complimentary macarons with
            your company logo for your&nbsp;team.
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
