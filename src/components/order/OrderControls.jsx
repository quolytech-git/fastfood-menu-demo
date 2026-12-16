import { motion } from 'framer-motion';
import { LOCATIONS } from '../../data/hotpressData';
import { useCart } from '../../context/CartContext';
import './OrderControls.css';

const FULFILLMENT_MODES = [
  { id: 'pickup', label: 'Pickup · 6 min' },
  { id: 'delivery', label: 'Delivery · 25 min' },
];

export function OrderControls() {
  const {
    fulfillment,
    setFulfillment,
    selectedKitchenId,
    setSelectedKitchenId,
    selectedKitchen,
  } = useCart();

  return (
    <div className="hp-order-controls">
      <div className="hp-order-controls__top">
        <div
          className="hp-order-controls__segmented"
          role="tablist"
          aria-label="Fulfillment method"
        >
          {FULFILLMENT_MODES.map((mode) => {
            const isActive = fulfillment === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hp-order-controls__seg-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setFulfillment(mode.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="hp-order-fulfillment-pill"
                    className="hp-order-controls__seg-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="hp-order-controls__seg-label">{mode.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hp-order-controls__kitchen-info">
          <span className="hp-order-controls__dot" aria-hidden="true" />
          <span>
            <strong>{selectedKitchen.name}</strong> · {selectedKitchen.address} ·{' '}
            {selectedKitchen.status}
          </span>
        </div>
      </div>

      <div
        className="hp-order-controls__kitchens"
        role="radiogroup"
        aria-label="Choose a Tirona kitchen"
      >
        {LOCATIONS.map((loc) => {
          const isSelected = loc.id === selectedKitchenId;
          return (
            <button
              key={loc.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`hp-order-controls__kitchen-pill ${
                isSelected ? 'is-selected' : ''
              }`}
              onClick={() => setSelectedKitchenId(loc.id)}
            >
              <span className="hp-order-controls__kitchen-name">{loc.name}</span>
              <span className="hp-order-controls__kitchen-addr">{loc.address}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
