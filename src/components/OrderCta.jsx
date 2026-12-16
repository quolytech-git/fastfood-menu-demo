import { motion } from 'framer-motion';
import { ORDER_CTA_ASSETS, ORDER_ONLINE_URL } from '../data/hotpressData';
import { HP_EASE, Reveal } from './MotionPrimitives';
import './OrderCta.css';

export function OrderCta() {
  const scrollToLocations = (e) => {
    e.preventDefault();
    const el = document.getElementById('locations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="order" className="hp-order-cta">
      <div className="hp-container">
        <Reveal>
          <div className="hp-order-cta__card">
            <div className="hp-order-cta__left">
              <h2 className="hp-order-cta__title">
                HUNGRY?
                <br />
                PRESS HERE.
              </h2>
              <p className="hp-order-cta__copy">
                Order online and we bring it to your door, or come by any of our
                five kitchens.
              </p>

              <div className="hp-order-cta__actions">
                <a
                  href={ORDER_ONLINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hp-btn hp-btn--dark hp-btn--lg"
                >
                  Order online
                </a>
                <a
                  href="#locations"
                  onClick={scrollToLocations}
                  className="hp-btn hp-btn--dark-outline hp-btn--lg"
                >
                  Find a kitchen
                </a>
              </div>
            </div>

            <div className="hp-order-cta__right">
              <motion.div
                className="hp-order-cta__box-wrap"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: HP_EASE }}
              >
                <img
                  src={ORDER_CTA_ASSETS.boxImage}
                  alt="Open black Hotpress takeout box"
                  className="hp-order-cta__box-img"
                  loading="lazy"
                />
              </motion.div>

              <div className="hp-order-cta__modes">
                {ORDER_CTA_ASSETS.modes.map((mode) => (
                  <div key={mode.title} className="hp-order-cta__mode">
                    <h3 className="hp-order-cta__mode-title">{mode.title}</h3>
                    <p className="hp-order-cta__mode-desc">{mode.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
