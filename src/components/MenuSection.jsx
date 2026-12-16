import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS, formatPrice } from '../data/hotpressData';
import { LeafIcon } from './Icons';
import { HP_EASE, Reveal } from './MotionPrimitives';
import './MenuSection.css';

export function MenuSection() {
  const [activeTab, setActiveTab] = useState('Burgers');
  const items = MENU_ITEMS[activeTab] || [];

  return (
    <section id="menu" className="hp-menu">
      <div className="hp-container">
        <Reveal className="hp-menu__header">
          <h2 className="hp-display-h2">
            CHOOSE FROM{' '}
            <span className="hp-display-h2--accent">NINE BURGERS.</span>
          </h2>

          <div className="hp-menu__tabs" role="tablist" aria-label="Menu categories">
            {MENU_CATEGORIES.map((category) => {
              const isActive = category === activeTab;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`hp-menu__tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="hp-menu-tab-pill"
                      className="hp-menu__tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="hp-menu__tab-label">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="hp-menu__grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: HP_EASE }}
          >
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                className="hp-menu-card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.035, 0.25),
                  ease: HP_EASE,
                }}
              >
                <div className="hp-menu-card__top">
                  <span className="hp-menu-card__index">{item.index}</span>
                  <div className="hp-menu-card__price-group">
                    {item.vegan && (
                      <span className="hp-menu-card__vegan">
                        <LeafIcon size={12} color="#57c46b" />
                        <span>VEGAN</span>
                      </span>
                    )}
                    <span className="hp-menu-card__price">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>

                <div className="hp-menu-card__media">
                  <div className="hp-menu-card__glow" aria-hidden="true" />
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className={`hp-menu-card__img ${
                      activeTab === 'Shakes' ? 'hp-menu-card__img--tall' : ''
                    }`}
                  />
                </div>

                <div className="hp-menu-card__body">
                  <h3 className="hp-menu-card__title">{item.name}</h3>
                  <p className="hp-menu-card__desc">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
