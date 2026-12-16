import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MENU_ITEMS,
  TRAY_ASSETS,
} from '../data/hotpressData';
import { useCart } from '../context/CartContext';
import { LeafIcon, PlusIcon } from './Icons';
import { AnimatedPrice, HP_EASE, Reveal } from './MotionPrimitives';
import './TrayBuilder.css';

export function TrayBuilder() {
  const burgers = MENU_ITEMS.Burgers;
  const [selectedId, setSelectedId] = useState(burgers[0].id);
  const navigate = useNavigate();
  const { addBurgerTray } = useCart();

  const selectedBurger =
    burgers.find((burger) => burger.id === selectedId) || burgers[0];
  const trayTotal = selectedBurger.price + TRAY_ASSETS.addOnPrice;

  const handleOrderTray = () => {
    addBurgerTray(selectedBurger);
    navigate('/order');
  };

  return (
    <section id="tray" className="hp-tray">
      <div className="hp-container">
        <Reveal>
          <div className="hp-tray__card">
            {/* Floating tilted circular sticker */}
            <motion.div
              className="hp-tray__sticker"
              initial={{ rotate: 12, scale: 0.9 }}
              whileInView={{ rotate: 9, scale: 1 }}
              whileHover={{ rotate: 4, scale: 1.06 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: HP_EASE }}
              aria-label="Save $2.50"
            >
              <span className="hp-tray__sticker-label">SAVE</span>
              <span className="hp-tray__sticker-amount">$2.50</span>
            </motion.div>

            <div className="hp-tray__header">
              <p className="hp-eyebrow">SPECIAL OFFER</p>
              <h2 className="hp-display-h2">
                MAKE IT A{' '}
                <span className="hp-display-h2--accent">TRAY.</span>
              </h2>
              <p className="hp-tray__subtitle">
                Pick any burger from the menu. Fries and a shake come with it for
                $7.00 more, $2.50 less than ordered separately.
              </p>
            </div>

            {/* Combo visual equation */}
            <div className="hp-tray__visuals">
              <div className="hp-tray__item-slot hp-tray__item-slot--burger">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedBurger.id}
                    src={selectedBurger.image}
                    alt={selectedBurger.name}
                    className={`hp-tray__img hp-tray__img--burger ${
                      selectedBurger.localStudio ? 'hp-tray__img--studio' : ''
                    }`}
                    initial={{ opacity: 0, y: 12, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.94 }}
                    transition={{ duration: 0.32, ease: HP_EASE }}
                  />
                </AnimatePresence>
              </div>

              <span className="hp-tray__plus" aria-hidden="true">
                <PlusIcon size={22} color="#ffc124" />
              </span>

              <div className="hp-tray__item-slot">
                <img
                  src={TRAY_ASSETS.fries}
                  alt="Skin-on fries"
                  className="hp-tray__img hp-tray__img--fries"
                  loading="lazy"
                />
              </div>

              <span className="hp-tray__plus" aria-hidden="true">
                <PlusIcon size={22} color="#ffc124" />
              </span>

              <div className="hp-tray__item-slot">
                <img
                  src={TRAY_ASSETS.shake}
                  alt="House shake"
                  className="hp-tray__img hp-tray__img--shake"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="hp-tray__divider" />

            {/* 9 Burger Selector Pills */}
            <div
              className="hp-tray__pills"
              role="radiogroup"
              aria-label="Choose burger for your tray"
            >
              {burgers.map((burger) => {
                const isSelected = burger.id === selectedBurger.id;
                return (
                  <button
                    key={burger.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`hp-tray__pill ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedId(burger.id)}
                  >
                    {burger.vegan && (
                      <LeafIcon
                        size={13}
                        color={isSelected ? '#0b0c0e' : '#57c46b'}
                      />
                    )}
                    <span>{burger.shortName}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Summary Row */}
            <div className="hp-tray__summary">
              <div className="hp-tray__summary-text">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={selectedBurger.id}
                    className="hp-tray__selected-name"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: HP_EASE }}
                  >
                    {selectedBurger.name}
                  </motion.span>
                </AnimatePresence>
                <span className="hp-tray__summary-sub">
                  with fries and a shake of your choice
                </span>
              </div>

              <div className="hp-tray__summary-cta">
                <AnimatedPrice
                  value={trayTotal}
                  className="hp-tray__price"
                />
                <button
                  type="button"
                  onClick={handleOrderTray}
                  className="hp-btn hp-btn--primary hp-btn--lg"
                >
                  Order this tray
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
