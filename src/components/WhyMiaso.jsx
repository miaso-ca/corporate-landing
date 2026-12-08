import { useEffect, useState } from 'react'
import './WhyMiaso.css'
import photo1 from '../assets/photos/gallery/event-candles-greenery-spread.jpg'
import photo2 from '../assets/photos/gallery/event-bruschetta-cocktails.jpg'
import photo3 from '../assets/photos/gallery/event-styling-details.jpg'
import photo4 from '../assets/photos/gallery/event-service-table.jpg'
import photo5 from '../assets/photos/gallery/event-blini-miaso-card.jpg'

const CHECKLIST = [
  'Prepared by our own team in a licensed commercial kitchen',
  'Fresh food prepared to order',
  'A menu tailored to your event and guest count',
  'Dietary accommodations confirmed during planning',
  'Presentation and signage options matched to your event',
  'Delivery, setup, staffing and cleanup available depending on the package',
  'A clear quote with all services and inclusions defined upfront',
]

const PHOTOS = [
  { src: photo1, alt: 'A MIASO holiday buffet with candles, evergreen branches, red berries and a spread of canapés, salads and desserts' },
  { src: photo2, alt: 'Tomato bruschetta on a silver tray with festive cocktails garnished with edible flowers' },
  { src: photo3, alt: 'Holiday table styling by MIASO: winterberry branches in a silver vase, candles with red velvet ribbons and a MIASO QR card' },
  { src: photo4, alt: 'A MIASO team member serving guests at a holiday buffet decorated with candles and red ribbons' },
  { src: photo5, alt: 'Pea pancakes with avocado cream on an ornate silver tray, beside a MIASO card and red tassel trim' },
]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function PhotoCarousel({ photos }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = setInterval(() => setIndex((i) => (i + 1) % photos.length), 4000)
    return () => clearInterval(id)
  }, [photos.length])

  return (
    <div className="why-miaso__photo-frame">
      {photos.map((photo, i) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          loading={i === 0 ? 'eager' : 'lazy'}
          className={`why-miaso__photo ${i === index ? 'why-miaso__photo--active' : ''}`}
        />
      ))}
      <div className="why-miaso__dots">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            className={`why-miaso__dot ${i === index ? 'why-miaso__dot--active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default function WhyMiaso() {
  // No reveal wrapper here on purpose - see CateringOptions.jsx for the
  // full explanation. This section (heading + carousel + 7-item checklist)
  // was tall enough that the whole-section IntersectionObserver didn't
  // reliably clear its 0.15 threshold right after it came into view.
  return (
    <section className="section" id="why-miaso">
      <h2 className="why-miaso__heading">
        You Manage the Event <span className="why-miaso__arrow">→</span> We Manage the Catering
        Details.
      </h2>

      <div className="why-miaso__intro">
        <p>
          Catering takes more than good food — timing, presentation, dietary needs, delivery,
          setup and service all have to align. MIASO picks the right format and coordinates it
          around your venue, guests and budget, so you can focus on hosting.
        </p>
      </div>

      <div className="why-miaso">
        <PhotoCarousel photos={PHOTOS} />

        <ul className="why-miaso__checklist">
          {CHECKLIST.map((item) => (
            <li key={item}>
              <span className="pill pill--on-light">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
