import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatPrice } from '../data/hotpressData';
import { useCart } from '../context/CartContext';
import { OrderControls } from '../components/order/OrderControls';
import { OrderMenuGrid } from '../components/order/OrderMenuGrid';
import { OrderBag } from '../components/order/OrderBag';
import { OrderConfirmation } from '../components/order/OrderConfirmation';
import { HP_EASE } from '../components/MotionPrimitives';
import './OrderPage.css';

export function OrderPage() {
  const { clearCart, totals } = useCart();
  const [placedOrder, setPlacedOrder] = useState(null);
  const [isBagVisible, setIsBagVisible] = useState(false);
  const bagRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Order online · Tirona';
    return () => {
      document.title = 'Tirona · Smash burgers under pressure';
    };
  }, []);

  useEffect(() => {
    const el = bagRef.current;
    if (!el || placedOrder) {
      setIsBagVisible(false);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsBagVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [placedOrder]);

  const handlePlaceOrder = (orderDetails) => {
    const ticketId = `TR-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlacedOrder({ ...orderDetails, ticketId });
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setPlacedOrder(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBag = () => {
    if (bagRef.current) {
      bagRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="hp-order-page">
      <div className="hp-container">
        <motion.div
          className="hp-order-page__header"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: HP_EASE }}
        >
          <Link to="/" className="hp-order-page__back">
            ← Back to Tirona
          </Link>
          <p className="hp-eyebrow">PRESSED ONE AT A TIME</p>
          <h1 className="hp-display-h2">
            ORDER <span className="hp-display-h2--accent">ONLINE.</span>
          </h1>
          <p className="hp-order-page__subtitle">
            Pick your kitchen, build your tray or add burgers and sides, and
            collect hot off the steel in six minutes.
          </p>
        </motion.div>

        {placedOrder ? (
          <OrderConfirmation order={placedOrder} onReset={handleReset} />
        ) : (
          <div className="hp-order-page__flow">
            <OrderControls />

            <div className="hp-order-page__grid">
              <div className="hp-order-page__menu-col">
                <OrderMenuGrid />
              </div>

              <div ref={bagRef} className="hp-order-page__bag-col">
                <OrderBag onPlaceOrder={handlePlaceOrder} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile sticky bag summary bar */}
      {!placedOrder && totals.count > 0 && !isBagVisible && (
        <div className="hp-order-mobile-bar">
          <button
            type="button"
            className="hp-btn hp-btn--primary hp-btn--lg hp-order-mobile-bar__btn"
            onClick={scrollToBag}
          >
            <span>View bag ({totals.count})</span>
            <span>{formatPrice(totals.total)}</span>
          </button>
        </div>
      )}
    </main>
  );
}
