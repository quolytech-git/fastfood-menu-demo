import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MENU_ITEMS,
  TRAY_ASSETS,
  formatPrice,
} from '../../data/hotpressData';
import { useCart } from '../../context/CartContext';
import { LeafIcon, PlusIcon } from '../Icons';
import { HP_EASE } from '../MotionPrimitives';
import './OrderMenuGrid.css';

const ORDER_TABS = ['Burgers', 'Trays', 'Sides', 'Shakes', 'Dips'];

export function OrderMenuGrid() {
  const [activeTab, setActiveTab] = useState('Burgers');
  const [trayShake, setTrayShake] = useState(MENU_ITEMS.Shakes[0].name);
  const { items, addItem, addBurgerTray, updateQuantity } = useCart();

  const isTraysTab = activeTab === 'Trays';
  const catalogItems = isTraysTab
    ? MENU_ITEMS.Burgers
    : MENU_ITEMS[activeTab] || [];

  const getCartEntry = (item) => {
    const key = isTraysTab
      ? `tray:${item.id}:${trayShake}`
      : `${activeTab.toLowerCase()}:${item.id}`;
    return {
      cartKey: key,
      entry: items.find((c) => c.cartKey === key),
    };
  };

  const handleAdd = (item) => {
    if (isTraysTab) {
      addBurgerTray(item, trayShake);
      return;
    }
    addItem({
      cartKey: `${activeTab.toLowerCase()}:${item.id}`,
      id: item.id,
      category: activeTab,
      name: item.name,
      subtitle:
        activeTab === 'Burgers'
          ? 'Single burger'
          : activeTab.slice(0, -1),
      unitPrice: item.price,
      savings: 0,
      image: item.image,
    });
  };

  return (
    <div className="hp-order-menu">
      <div className="hp-order-menu__bar">
        <div
          className="hp-order-menu__tabs"
          role="tablist"
          aria-label="Order menu categories"
        >
          {ORDER_TABS.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hp-order-menu__tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {isActive && (
                  <motion.span
                    layoutId="hp-order-cat-pill"
                    className="hp-order-menu__tab-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="hp-order-menu__tab-label">{tab}</span>
              </button>
            );
          })}
        </div>

        {isTraysTab && (
          <div className="hp-order-menu__shake-picker">
            <span className="hp-order-menu__shake-label">Shake in tray:</span>
            <div className="hp-order-menu__shake-pills">
              {MENU_ITEMS.Shakes.map((shake) => {
                const selected = trayShake === shake.name;
                return (
                  <button
                    key={shake.id}
                    type="button"
                    className={`hp-order-menu__shake-pill ${
                      selected ? 'is-selected' : ''
                    }`}
                    onClick={() => setTrayShake(shake.name)}
                  >
                    {shake.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="hp-order-menu__grid"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: HP_EASE }}
        >
          {catalogItems.map((item) => {
            const { cartKey, entry } = getCartEntry(item);
            const displayPrice = isTraysTab
              ? item.price + TRAY_ASSETS.addOnPrice
              : item.price;

            return (
              <article key={item.id} className="hp-order-card">
                <div className="hp-order-card__top">
                  <span className="hp-order-card__index">{item.index}</span>
                  <div className="hp-order-card__badges">
                    {isTraysTab && (
                      <span className="hp-order-card__save">SAVE $2.50</span>
                    )}
                    {item.vegan && (
                      <span className="hp-menu-card__vegan">
                        <LeafIcon size={12} color="#57c46b" />
                        <span>VEGAN</span>
                      </span>
                    )}
                    <span className="hp-order-card__price">
                      {formatPrice(displayPrice)}
                    </span>
                  </div>
                </div>

                <div className="hp-order-card__media">
                  <div className="hp-order-card__glow" aria-hidden="true" />
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className={`hp-order-card__img ${
                      activeTab === 'Shakes' ? 'hp-order-card__img--tall' : ''
                    } ${item.localStudio ? 'hp-menu-card__img--studio' : ''}`}
                  />
                </div>

                <div className="hp-order-card__body">
                  <h3 className="hp-order-card__title">
                    {isTraysTab ? `${item.name} TRAY` : item.name}
                  </h3>
                  <p className="hp-order-card__desc">
                    {isTraysTab
                      ? `Includes skin-on fries + ${trayShake.toLowerCase()} shake.`
                      : item.description}
                  </p>
                </div>

                <div className="hp-order-card__footer">
                  {entry ? (
                    <div className="hp-stepper" aria-label={`${item.name} quantity`}>
                      <button
                        type="button"
                        className="hp-stepper__btn"
                        onClick={() => updateQuantity(cartKey, -1)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span className="hp-stepper__count">{entry.quantity}</span>
                      <button
                        type="button"
                        className="hp-stepper__btn"
                        onClick={() => updateQuantity(cartKey, 1)}
                        aria-label={`Add one more ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="hp-order-card__add-btn"
                      onClick={() => handleAdd(item)}
                    >
                      <PlusIcon size={15} color="#ffc124" />
                      <span>{isTraysTab ? 'Add tray' : 'Add to bag'}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
