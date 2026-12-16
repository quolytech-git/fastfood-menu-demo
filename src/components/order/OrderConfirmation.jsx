import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatPrice } from '../../data/hotpressData';
import { BurgerPressIcon } from '../Icons';
import { HP_EASE } from '../MotionPrimitives';
import './OrderConfirmation.css';

const PREP_STAGES = ['BALL', 'PRESS', 'STACK', 'COUNTER'];

export function OrderConfirmation({ order, onReset }) {
  const [stageIdx, setStageIdx] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev < PREP_STAGES.length - 1 ? prev + 1 : prev));
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="hp-confirm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: HP_EASE }}
    >
      <div className="hp-confirm__card">
        <div className="hp-confirm__badge">
          <BurgerPressIcon size={18} color="#0b0c0e" />
          <span>ORDER #{order.ticketId} · RECEIVED</span>
        </div>

        <h2 className="hp-display-h2 hp-confirm__title">
          ON THE{' '}
          <span className="hp-display-h2--accent">FLAT-TOP.</span>
        </h2>

        <p className="hp-confirm__lead">
          {order.fulfillment === 'pickup'
            ? `Thank you, ${order.guestName}. We are pressing your order at ${order.kitchen.name} (${order.pickupSlot}).`
            : `Thank you, ${order.guestName}. ${order.kitchen.name} is pressing your order for delivery to ${order.address}.`}
        </p>

        {/* Live 4-step kitchen ticket tracker */}
        <div className="hp-confirm__stages" aria-label="Kitchen prep progress">
          {PREP_STAGES.map((label, idx) => {
            const state =
              idx < stageIdx
                ? 'is-done'
                : idx === stageIdx
                ? 'is-active'
                : 'is-pending';
            return (
              <div key={label} className={`hp-confirm__stage ${state}`}>
                <span className="hp-confirm__stage-dot" />
                <span className="hp-confirm__stage-label">{label}</span>
              </div>
            );
          })}
        </div>

        <div className="hp-confirm__receipt">
          <div className="hp-confirm__meta">
            <div>
              <span className="hp-confirm__meta-label">Kitchen</span>
              <span className="hp-confirm__meta-val">
                {order.kitchen.name} · {order.kitchen.address}
              </span>
            </div>
            <div>
              <span className="hp-confirm__meta-label">Contact</span>
              <span className="hp-confirm__meta-val">{order.phone}</span>
            </div>
          </div>

          <ul className="hp-confirm__items">
            {order.items.map((item) => (
              <li key={item.cartKey} className="hp-confirm__item">
                <span>
                  {item.quantity}× {item.name}
                </span>
                <span>{formatPrice(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>

          {order.note && (
            <p className="hp-confirm__note">Note: {order.note}</p>
          )}

          <div className="hp-confirm__total">
            <span>Total</span>
            <span className="hp-confirm__total-price">
              {formatPrice(order.totals.total)}
            </span>
          </div>
        </div>

        <div className="hp-confirm__actions">
          <button
            type="button"
            className="hp-btn hp-btn--primary hp-btn--lg"
            onClick={onReset}
          >
            Start another order
          </button>
          <Link to="/" className="hp-btn hp-btn--outline hp-btn--lg">
            Back to Tirona
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
