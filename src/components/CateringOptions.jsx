import './CateringOptions.css'
import QuickCaptureForm from './QuickCaptureForm.jsx'
import useReveal from '../hooks/useReveal.js'
import { setPreselect } from '../lib/preselect.js'
import { trackCardClick } from '../lib/analytics.js'
import { isXmas } from '../lib/campaign.js'
import xmasFullservicePhoto from '../assets/photos/xmas-fullservice-card.webp'
import lunchesPhoto from '../assets/photos/catering-lunches-venue.jpg'
import platterSpreadPhoto from '../assets/photos/catering-platter-tray.webp'
import fullserviceTableWidePhoto from '../assets/photos/catering-fullservice-christmas.webp'
import cupsLineupPhoto from '../assets/photos/catering-cups-lineup.webp'
import cartWidePhoto from '../assets/photos/catering-cart-wide.webp'

const OPTIONS = [
  {
    title: 'Office Lunches & Drop-Off Catering',
    priceLine: 'Coffee breaks from $13.50/guest',
    minimum: null,
    description:
      'Individual lunch boxes, power bowls, grazing boats, cups and sharing platters for meetings, training days, staff appreciation and office celebrations.',
    bestFor: 'meetings, training days, office celebrations',
    photo: lunchesPhoto,
    // ponytail: portrait source is a wide venue shot with a tall angled
    // wood-beam ceiling over the top ~55% - the 16:9 crop can't include
    // both that and the food, so bias hard toward the bottom to show the
    // cheese board, caprese skewers, charcuterie platter and dip bowl.
    photoPosition: '50% 95%',
    alt: 'Cheese board, caprese skewers and charcuterie platter spread on wood tables in a modern venue',
  },
  {
    title: 'Shareable Platters',
    priceLine: null,
    minimum: 'No minimum',
    description:
      'Beautifully styled spreads featuring cheeses, charcuterie, seasonal fruit, artisanal breads and optional hot bites — ideal for networking events, client receptions and open houses.',
    bestFor: 'networking events, client receptions',
    photo: platterSpreadPhoto,
    // ponytail: Olya flagged the previous photo as a table setup, not a
    // platter — this card is titled "Shareable Platters" so the photo
    // needs to actually show one. Overhead flat-lay of the wooden tray
    // itself, edge-to-edge, no ambiguity.
    photoPosition: '50% 50%',
    alt: 'Overhead view of a wooden charcuterie platter with cheese, cured meats, fruit and crackers, styled edge to edge',
  },
  {
    title: 'Individual Cups & Boats',
    priceLine: 'From $14.50 each, down to $12 at 200+',
    minimum: '10 cups',
    description:
      'Individually portioned charcuterie cups and grazing boats, prepared for easy serving at meetings, conferences, networking events and team celebrations. A polished, convenient option with minimal setup and cleanup.',
    bestFor: 'meetings, networking events, team celebrations',
    // ponytail: client sent an even stronger shot - five cups lined up
    // instead of one, better conveys "corporate catering at scale".
    // Source is 3:2, close to 16:9 already, only ~10% crop needed.
    photo: cupsLineupPhoto,
    photoPosition: '50% 50%',
    alt: 'Five MIASO-branded kraft cups filled with charcuterie, cheese, fruit and breadsticks lined up in a row',
  },
  {
    title: 'Mobile Cart',
    priceLine: 'From $22/guest + setup · 2-hour staffed service',
    minimum: null,
    description:
      'A fully refrigerated, staffed and styled food cart with charcuterie, salad or sandwich menus. A memorable focal point for conferences, expos, brand activations and company celebrations.',
    bestFor: 'conferences, expos, brand activations',
    // ponytail: this card was missing entirely - its description had
    // been sitting (wrongly) on Individual Cups & Boats. Photo is the
    // same staffed-cart shot originally used before Full-Service's
    // swap, unused since - genuinely shows the mobile cart format.
    photo: cartWidePhoto,
    photoPosition: '50% 52%',
    alt: 'MIASO mobile catering cart with staff member and MIASO logo, styled under an umbrella at an outdoor event',
  },
  {
    title: 'Full-Service Catering',
    priceLine: 'From $60/guest',
    minimum: '20 guests',
    description:
      'Customized menus, delivery, setup, professional service and cleanup for conferences, galas, product launches, award nights and larger business events.',
    bestFor: 'galas, product launches, award nights',
    // ponytail: 5 single-column cards + the full-width bar banner means
    // this one (the 5th) would otherwise sit alone in its row with an
    // empty gap beside it - `wide` gives it the same full-width
    // treatment as the bar banner instead, photo+text side by side.
    wide: true,
    // ponytail: client sent an even wider crop of the same moment -
    // shows the full length of the table (more dish variety) alongside
    // her plating, a stronger "full-service" shot than the tighter crop
    // it replaces.
    // Christmas variant: the hero already shows the candlelit table, so the card gets another angle.
    photo: isXmas ? xmasFullservicePhoto : fullserviceTableWidePhoto,
    photoPosition: '50% 50%',
    alt: 'Full-service MIASO catering: a complete holiday buffet table with candles, greenery, red ribbons and a wide selection of canapés',
  },
]

function BarCard({ delay }) {
  const { ref, visible } = useReveal({ delay })
  return (
    <div className={`catering-options__bar-card reveal ${visible ? 'reveal--visible' : ''}`} ref={ref}>
      <span className="pill pill--on-photo">Need Bar Service&nbsp;Too?</span>
      <p>
        We&rsquo;ve partnered with North Spirit Distillery for years to offer full bar
        service — bartenders, mixers and glassware — alongside MIASO catering. One
        booking, one point of contact — no juggling two vendors. Just mention it in
        the quote form below.
      </p>
    </div>
  )
}

function CateringCard({ option, delay }) {
  const { ref, visible } = useReveal({ delay })

  function handleQuoteClick() {
    trackCardClick(option.title)
    setPreselect({ format: option.title })
  }

  return (
    <div
      className={`catering-card ${option.wide ? 'catering-card--wide' : ''} reveal ${visible ? 'reveal--visible' : ''}`}
      ref={ref}
    >
      <div className="catering-card__photo">
        <img
          src={option.photo}
          alt={option.alt}
          loading="lazy"
          style={option.photoPosition ? { objectPosition: option.photoPosition } : undefined}
        />
      </div>
      <div className="catering-card__body">
        <h3 className="catering-card__title">{option.title}</h3>
        <p className="catering-card__desc">{option.description}</p>
        {(option.priceLine || option.minimum) && (
          <p className="catering-card__price">
            {option.priceLine}
            {option.priceLine && option.minimum && ' · '}
            {option.minimum}
          </p>
        )}
        <span className="pill pill--on-light catering-card__best-for">Best for: {option.bestFor}</span>
        <a className="btn catering-card__cta" href="#quote" onClick={handleQuoteClick}>
          Get a Quote
        </a>
      </div>
    </div>
  )
}

export default function CateringOptions() {
  // No top-level reveal here on purpose - this section is tall (5 cards +
  // quote form), and a single IntersectionObserver at the usual 0.15
  // threshold needs 15% of THIS WHOLE section visible before it fires.
  // Landing anywhere near its top (the common case, scrolling down from
  // StatsBar) showed far less than that, so the entire section - including
  // every card's own, individually-correct reveal nested inside it - sat
  // multiplied by this parent's stuck opacity:0 and stayed invisible until
  // scrolling well past the heading. Confirmed on a real phone. Each card
  // below already has its own appropriately-sized reveal; that's enough.
  return (
    <section className="section" id="catering-options">
      <h2>One Catering Partner for Every Corporate Occasion</h2>
      <p className="catering-options__intro">
        Whether you are planning a boardroom lunch, client reception, conference or company
        celebration, MIASO can tailor the menu, presentation and level of service to your event.
      </p>

      <div className="catering-options__grid">
        {OPTIONS.map((option, i) => (
          <CateringCard option={option} delay={i * 80} key={option.title} />
        ))}
        <BarCard delay={OPTIONS.length * 80} />
      </div>

      <div className="catering-options__quote">
        <h3>Let&rsquo;s Get You a Quote</h3>
        <p className="catering-options__quote-intro">
          Share your details and we&rsquo;ll follow up within 1 business day. Have your guest
          count, budget or venue ready? <a href="#quote">Use the full quote form</a> instead.
        </p>
        <QuickCaptureForm source="block-3" />
      </div>
    </section>
  )
}
