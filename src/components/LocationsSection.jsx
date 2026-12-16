import { useCallback, useEffect, useRef, useState } from 'react';
import { LOCATIONS } from '../data/hotpressData';
import { ChevronIcon } from './Icons';
import { CountUp, Reveal } from './MotionPrimitives';
import './LocationsSection.css';

export function LocationsSection() {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateControls = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 12);
  }, []);

  useEffect(() => {
    updateControls();
    window.addEventListener('resize', updateControls);
    return () => window.removeEventListener('resize', updateControls);
  }, [updateControls]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector('.hp-location-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 480;
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="locations" className="hp-locations">
      <div className="hp-container">
        <Reveal>
          <h2 className="hp-display-h2">
            WE PRESS IN{' '}
            <span className="hp-display-h2--accent">FIVE KITCHENS.</span>
          </h2>

          <div className="hp-locations__subrow">
            <div className="hp-locations__stat">
              <CountUp
                target={5}
                decimals={0}
                className="hp-locations__stat-num"
              />
              <div className="hp-locations__stat-copy">
                <span className="hp-locations__stat-main">
                  kitchens across Albania
                </span>
                <span className="hp-locations__stat-sub">
                  open every day, Blloku until 2 am
                </span>
              </div>
            </div>

            <div className="hp-carousel-controls">
              <button
                type="button"
                className="hp-carousel-btn"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous kitchen"
              >
                <ChevronIcon direction="left" size={18} />
              </button>
              <button
                type="button"
                className="hp-carousel-btn"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next kitchen"
              >
                <ChevronIcon direction="right" size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        onScroll={updateControls}
        className="hp-locations__track"
      >
        {LOCATIONS.map((loc) => (
          <article key={loc.id} className="hp-location-card">
            <div className="hp-location-card__media">
              <img
                src={loc.image}
                alt={`${loc.name} kitchen interior`}
                loading="lazy"
                className="hp-location-card__img"
              />
              <span className="hp-location-card__status">
                <span className="hp-location-card__dot" aria-hidden="true" />
                <span>{loc.status}</span>
              </span>
            </div>

            <div className="hp-location-card__body">
              <h3 className="hp-location-card__name">{loc.name}</h3>
              <div className="hp-location-card__divider" />

              <div className="hp-location-card__meta">
                <div className="hp-location-card__meta-col">
                  <span className="hp-location-card__meta-label">Address</span>
                  <span className="hp-location-card__meta-val">{loc.address}</span>
                </div>
                <div className="hp-location-card__meta-col">
                  <span className="hp-location-card__meta-label">Daily</span>
                  <span className="hp-location-card__meta-val">{loc.daily}</span>
                </div>
                <div className="hp-location-card__meta-col">
                  <span className="hp-location-card__meta-label">Seats</span>
                  <span className="hp-location-card__meta-val">{loc.seats}</span>
                </div>
              </div>

              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-btn hp-btn--outline hp-btn--md hp-location-card__btn"
              >
                Get directions
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
