import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BurgerPressIcon } from './Icons';
import { NAV_LINKS, ORDER_ONLINE_URL } from '../data/hotpressData';
import './Navbar.css';

export function Navbar({ isMobileOpen, onToggleMobile }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track visible section on home page for subtle active pill state
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveHash('');
      return undefined;
    }

    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className={`hp-nav ${scrolled ? 'hp-nav--scrolled' : ''}`}>
      <div className="hp-nav__inner">
        <a
          href="/#top"
          className="hp-nav__brand"
          onClick={(e) => handleAnchorClick(e, '#top')}
          aria-label="Hotpress home"
        >
          <BurgerPressIcon size={24} color="#ffc124" className="hp-nav__logo-icon" />
          <span className="hp-nav__wordmark">HOTPRESS</span>
        </a>

        <nav className="hp-nav__links" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={`/${item.href}`}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`hp-nav__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hp-nav__actions">
          <a
            href={ORDER_ONLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hp-btn hp-btn--primary hp-btn--md hp-nav__cta"
          >
            Order online
          </a>

          <button
            type="button"
            className={`hp-nav__burger-btn ${isMobileOpen ? 'is-open' : ''}`}
            onClick={onToggleMobile}
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileOpen}
          >
            <span className="hp-nav__burger-line hp-nav__burger-line--top" />
            <span className="hp-nav__burger-line hp-nav__burger-line--bottom" />
          </button>
        </div>
      </div>
    </header>
  );
}
