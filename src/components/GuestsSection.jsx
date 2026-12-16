import { useCallback, useEffect, useRef, useState } from 'react';
import { GUEST_REVIEWS } from '../data/hotpressData';
import { ChevronIcon, StarIcon } from './Icons';
import { CountUp, Reveal } from './MotionPrimitives';
import './GuestsSection.css';

function FiveStars({ size = 15 }) {
  return (
    <div className="hp-stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <StarIcon key={idx} size={size} color="#ffc124" />
      ))}
    </div>
  );
}

export function GuestsSection() {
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
    const firstCard = el.querySelector('.hp-guest-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 18 : 300;
    el.scrollBy({
      left: direction * step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="guests" className="hp-guests">
      <div className="hp-container">
        <Reveal>
          <h2 className="hp-display-h2">
            MOST COME BACK{' '}
            <span className="hp-display-h2--accent">IN A WEEK.</span>
          </h2>

          <div className="hp-guests__subrow">
            <div className="hp-guests__stat">
              <CountUp
                target={4.8}
                decimals={1}
                className="hp-guests__stat-num"
              />
              <div className="hp-guests__stat-copy">
                <FiveStars size={16} />
                <span className="hp-guests__stat-sub">
                  from 2,140 guest reviews
                </span>
              </div>
            </div>

            <div className="hp-carousel-controls">
              <button
                type="button"
                className="hp-carousel-btn"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous guest review"
              >
                <ChevronIcon direction="left" size={18} />
              </button>
              <button
                type="button"
                className="hp-carousel-btn"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next guest review"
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
        className="hp-guests__track"
      >
        {GUEST_REVIEWS.map((review) => (
          <article key={review.id} className="hp-guest-card">
            <img
              src={review.image}
              alt="Hotpress guest portrait"
              loading="lazy"
              className="hp-guest-card__img"
            />
            <div className="hp-guest-card__scrim" aria-hidden="true" />
            <div className="hp-guest-card__overlay">
              <FiveStars size={14} />
              <p className="hp-guest-card__quote">{review.quote}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
