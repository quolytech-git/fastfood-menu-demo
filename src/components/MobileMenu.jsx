import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_LINKS, ORDER_ONLINE_URL } from '../data/hotpressData';
import { HP_EASE } from './MotionPrimitives';
import './MobileMenu.css';

export function MobileMenu({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    onClose();

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 180);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="hp-mobile-menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: HP_EASE }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="hp-mobile-menu__inner">
            <nav className="hp-mobile-menu__nav">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="hp-mobile-menu__link"
                  onClick={(e) => handleLinkClick(e, item.href)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: 0.05 + idx * 0.04,
                    ease: HP_EASE,
                  }}
                >
                  <span>{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="hp-mobile-menu__footer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.28, ease: HP_EASE }}
            >
              <a
                href={ORDER_ONLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-btn hp-btn--primary hp-btn--lg hp-mobile-menu__cta"
                onClick={onClose}
              >
                Order online
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
