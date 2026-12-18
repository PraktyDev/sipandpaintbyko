'use client';
import { useEffect, useState } from 'react';

const VENUES = [
  {
    id: 'varuna',
    name: 'Varuna',
    subtitle: 'by the Good Beach',
    city: 'Abuja',
    meta: 'Wed – Sun · 2pm – 6pm · Restaurant & Poolside',
    img: '/images/venue/Varuna.PNG',
    alt: 'Varuna by the Good Beach Sip & Paint flyer — Wed to Sun, 2pm to 6pm, 1561 Ahmadu Bello Way, Abuja',
    venueId: 'varuna',
    packagesId: 'varuna-packages',
    accent: 'var(--blush)',
  },
  {
    id: 'brown-label',
    name: 'Brown Label',
    subtitle: 'KO × Brown Label',
    city: 'Abuja',
    meta: 'Every Saturday · 2pm – 5pm · Wuse Zone 6',
    img: '/images/venue/Brown-Label.JPG.jpeg',
    alt: 'Brown Label Sip & Paint by KO flyer — Every Saturday, 2pm to 5pm, 8B Dire Dawa, Wuse Zone 6, Abuja',
    venueId: 'brown-label',
    packagesId: 'brown-label-packages',
    accent: 'var(--marigold)',
  },
  {
    id: 'eko-spin',
    name: 'Eko Spin',
    subtitle: 'Ikate Elegushi',
    city: 'Lagos',
    meta: 'Open everyday · 9am – 8pm · Café & Studio',
    img: '/images/venue/Eko-Spin.JPG.jpeg',
    alt: 'Eko Spin Sip & Paint by KO flyer — Open everyday, 9am to 8pm, Ikate Elegushi, Lagos',
    venueId: 'eko-spin',
    packagesId: 'eko-spin-packages',
    accent: 'var(--clay)',
  },
];

const CITIES = ['All', 'Abuja', 'Lagos'];
const SLOT_TILTS = ['-1.1deg', '0.9deg', '-0.8deg'];

export default function VenueHub() {
  const [city, setCity] = useState('All');
  const [order, setOrder] = useState([0, 1, 2]);

  useEffect(() => {
    // Randomize display order on each visit after hydration so no venue sits first permanently.
    const next = [0, 1, 2];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
  }, []);

  const ordered = order.map((idx) => VENUES[idx]);
  const visible = city === 'All' ? ordered : ordered.filter((v) => v.city === city);

  function jumpTo(e, targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();

    // Ensure reveal-on-scroll elements in or near the target are visible immediately on jump
    target.classList.add('on');
    target.querySelectorAll('.rv').forEach((node) => node.classList.add('on'));
    if (target.nextElementSibling) {
      target.nextElementSibling.querySelectorAll('.rv').forEach((node) => node.classList.add('on'));
    }

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', `#${targetId}`);
    }

    target.classList.remove('spot-flash');
    void target.offsetWidth;
    target.classList.add('spot-flash');
    window.setTimeout(() => target.classList.remove('spot-flash'), 1600);
  }

  return (
    <section className="vhub" id="venues" aria-label="Our three venues">
      <div className="wrap">
        <div className="vhub-head rv">
          <div>
            <h2>Three spots. Your pick.</h2>
            <p className="vhub-lead">
              Abuja or Lagos, every home gets the same canvas, instructors and energy. Pick a venue to jump straight to its space or its packages.
            </p>
          </div>
          <div className="vhub-controls" role="group" aria-label="Filter venues by city">
            <div className="vhub-pills">
              {CITIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`vhub-pill${city === c ? ' active' : ''}`}
                  onClick={() => setCity(c)}
                  aria-pressed={city === c}
                >
                  {c === 'All' ? 'All 3 venues' : c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`vhub-grid${visible.length === 1 ? ' single' : ''}`}>
          {visible.map((v, i) => (
            <article
              key={v.id}
              className="vhub-card"
              style={{ '--tilt': SLOT_TILTS[i % SLOT_TILTS.length], '--accent': v.accent }}
            >
              <a
                href={`#${v.venueId}`}
                className="vhub-poster"
                onClick={(e) => jumpTo(e, v.venueId)}
                aria-label={`Explore ${v.name} venue details`}
              >
                <img
                  src={v.img}
                  alt={v.alt}
                  width={1500}
                  height={1875}
                  loading="eager"
                />
              </a>
              <div className="vhub-body">
                <div className="vhub-top">
                  <div>
                    <h3>{v.name}</h3>
                    <p className="vhub-sub">{v.subtitle}</p>
                  </div>
                  <span className="vhub-city" data-city={v.city}>{v.city}</span>
                </div>
                <p className="vhub-meta">{v.meta}</p>
                <div className="vhub-actions">
                  <a
                    className="btn"
                    href={`#${v.packagesId}`}
                    onClick={(e) => jumpTo(e, v.packagesId)}
                  >
                    View packages
                  </a>
                  <a
                    className="btn alt"
                    href={`#${v.venueId}`}
                    onClick={(e) => jumpTo(e, v.venueId)}
                  >
                    View venue
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visible.length > 1 && (
          <p className="vhub-swipe" aria-hidden="true">Swipe sideways to compare all {visible.length} →</p>
        )}
      </div>
    </section>
  );
}
