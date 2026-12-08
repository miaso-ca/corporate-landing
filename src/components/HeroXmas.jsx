import './HeroXmas.css'
import buffetPhoto from '../assets/photos/xmas-hero-buffet.webp'
import tempuraPhoto from '../assets/photos/xmas-hero-tempura.webp'
import fruitPhoto from '../assets/photos/xmas-hero-fruit.webp'
import useReveal from '../hooks/useReveal.js'

// Christmas first screen, rendered instead of <Hero /> only in the
// ?campaign=xmas variant (see App.jsx). Reuses Hero.css for the shared
// frame (.hero, .hero__title, .hero__desc ...); layout specifics live in
// HeroXmas.css. Three grid areas so the phone order can be
// text -> collage -> button.
export default function HeroXmas({ onRequestQuote }) {
  const eyebrow = useReveal({ immediate: true, delay: 100 })
  const top = useReveal({ immediate: true, delay: 280 })
  const media = useReveal({ immediate: true, delay: 400 })
  const actions = useReveal({ immediate: true, delay: 460 })
  const cls = (r, extra = '') => `${extra} reveal ${r.visible ? 'reveal--visible' : ''}`

  return (
    <section className="hero hero-xmas" id="top">
      <div className="hero__grid hero-xmas__grid">
        <div className="hero-xmas__top">
          <span
            className={cls(eyebrow, 'pill pill--on-light reveal--fast')}
            ref={eyebrow.ref}
          >
            Holiday offer · Book by December&nbsp;20
          </span>
          <div className={cls(top)} ref={top.ref}>
            <h1 className="hero__title">
              Corporate Christmas Catering That Makes Hosting&nbsp;Effortless
            </h1>
            <p className="hero-xmas__price">
              $55 per guest + complimentary macarons with your company&nbsp;logo
            </p>
            <p className="hero__desc">
              Book by December 20 — celebrate anytime, even in January. From 20&nbsp;guests,
              with delivery and setup across Toronto&nbsp;&amp; the&nbsp;GTA.
            </p>
          </div>
        </div>

        <div className={cls(media, 'hero-xmas__collage')} ref={media.ref}>
          <img
            className="hero-xmas__big"
            src={buffetPhoto}
            alt="A tiered black-draped MIASO buffet with canapés, tempura shrimp cups and fresh flowers"
          />
          <img
            src={tempuraPhoto}
            alt="Tempura shrimp served upright in clear tasting cups with sweet chili sauce"
            loading="eager"
          />
          <img
            src={fruitPhoto}
            alt="Fresh fruit platter with strawberries, kiwi, dragon fruit, pomegranate and grapes"
            loading="eager"
          />
        </div>

        <div className={cls(actions, 'hero-xmas__actions')} ref={actions.ref}>
          <button className="btn" type="button" onClick={onRequestQuote}>
            Book your holiday&nbsp;party
          </button>
          <div className="hero__trust">
            Made fresh to order · Flexible dietary options · Delivery, setup and staffed
            service available
          </div>
        </div>
      </div>
    </section>
  )
}
