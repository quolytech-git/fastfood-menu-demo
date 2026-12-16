import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { formatPrice } from '../../data/hotpressData';
import { useCart } from '../../context/CartContext';
import { AnimatedPrice, HP_EASE } from '../MotionPrimitives';
import './OrderBag.css';

const PICKUP_SLOTS = ['ASAP · 6 min', 'In 15 min', 'In 30 min'];

export function OrderBag({ onPlaceOrder }) {
  const {
    items,
    fulfillment,
    selectedKitchen,
    pickupSlot,
    setPickupSlot,
    updateQuantity,
    clearCart,
    totals,
  } = useCart();

  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Add at least one item to your bag first.');
      return;
    }
    if (!guestName.trim()) {
      setError('Please enter your name for the order ticket.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter a phone number in case the kitchen needs you.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      setError('Please enter your street address for delivery.');
      return;
    }
    setError('');
    onPlaceOrder({
      guestName: guestName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
      kitchen: selectedKitchen,
      fulfillment,
      pickupSlot,
      items: [...items],
      totals: { ...totals },
    });
  };

  return (
    <aside className="hp-bag" aria-label="Order bag and checkout">
      <div className="hp-bag__header">
        <div className="hp-bag__title-row">
          <h2 className="hp-bag__title">YOUR BAG</h2>
          <span className="hp-bag__count">{totals.count}</span>
        </div>
        {items.length > 0 && (
          <button type="button" className="hp-bag__clear" onClick={clearCart}>
            Clear
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="hp-bag__empty">
          <p>Your bag is empty.</p>
          <span>Pick a burger, tray, side, shake, or dip from the menu.</span>
        </div>
      ) : (
        <ul className="hp-bag__list">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.cartKey}
                className="hp-bag__item"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: HP_EASE }}
              >
                <div className="hp-bag__item-inner">
                  <img
                    src={item.image}
                    alt=""
                    className="hp-bag__item-img"
                  />
                  <div className="hp-bag__item-info">
                    <span className="hp-bag__item-name">{item.name}</span>
                    <span className="hp-bag__item-sub">{item.subtitle}</span>
                    <span className="hp-bag__item-price">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                  <div className="hp-bag__mini-stepper">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.cartKey, -1)}
                      aria-label={`Decrease ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.cartKey, 1)}
                      aria-label={`Increase ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <form className="hp-bag__form" onSubmit={handleSubmit} noValidate>
        {fulfillment === 'pickup' ? (
          <div className="hp-bag__field">
            <span className="hp-bag__label">
              Pickup at {selectedKitchen.name}
            </span>
            <div className="hp-bag__slots">
              {PICKUP_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  className={`hp-bag__slot ${
                    pickupSlot === slot ? 'is-active' : ''
                  }`}
                  onClick={() => setPickupSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="hp-bag__field">
            <label htmlFor="order-address" className="hp-bag__label">
              Delivery address
            </label>
            <input
              id="order-address"
              type="text"
              className="hp-bag__input"
              placeholder="Rruga Murat Toptani 12, Apt 4"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        )}

        <div className="hp-bag__row-2">
          <div className="hp-bag__field">
            <label htmlFor="order-name" className="hp-bag__label">
              Name
            </label>
            <input
              id="order-name"
              type="text"
              className="hp-bag__input"
              placeholder="Arben Krasniqi"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </div>

          <div className="hp-bag__field">
            <label htmlFor="order-phone" className="hp-bag__label">
              Phone
            </label>
            <input
              id="order-phone"
              type="tel"
              className="hp-bag__input"
              placeholder="+355 69 555 0142"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="hp-bag__field">
          <label htmlFor="order-note" className="hp-bag__label">
            Kitchen note (optional)
          </label>
          <input
            id="order-note"
            type="text"
            className="hp-bag__input"
            placeholder="No pickles on one burger, extra napkins..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="hp-bag__totals">
          <div className="hp-bag__total-line">
            <span>Subtotal</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>
          {totals.savings > 0 && (
            <div className="hp-bag__total-line hp-bag__total-line--green">
              <span>Tray bundle savings</span>
              <span>−{formatPrice(totals.savings)}</span>
            </div>
          )}
          <div className="hp-bag__total-line">
            <span>
              {fulfillment === 'pickup' ? 'Counter pickup' : 'Courier delivery'}
            </span>
            <span>
              {totals.deliveryFee > 0 ? formatPrice(totals.deliveryFee) : 'Free'}
            </span>
          </div>
          <div className="hp-bag__grand-total">
            <span>Total</span>
            <AnimatedPrice value={totals.total} className="hp-bag__grand-price" />
          </div>
        </div>

        {error && (
          <p className="hp-bag__error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="hp-btn hp-btn--primary hp-btn--lg hp-bag__submit"
        >
          Place order · {formatPrice(totals.total)}
        </button>
      </form>
    </aside>
  );
}
