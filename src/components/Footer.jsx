import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FOOTER_COLUMNS, HERO_ASSETS } from '../data/hotpressData';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './Icons';
import { HP_EASE } from './MotionPrimitives';
import './Footer.css';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleFooterLink = (e, href) => {
    if (!href.startsWith('/#')) return;
    e.preventDefault();
    const id = href.replace('/#', '');

    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }

    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="hp-footer">
      <div className="hp-container hp-footer__inner">
        {/* Giant TIR[Burger]NA wordmark graphic */}
        <motion.div
          className="hp-footer__giant-wrap"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: HP_EASE }}
          aria-label="Tirona"
        >
          <span className="hp-footer__giant-letter">TIR</span>
          <span className="hp-footer__giant-burger">
            <img
              src={HERO_ASSETS.centerBurger.src}
              alt=""
              loading="lazy"
            />
          </span>
          <span className="hp-footer__giant-letter">NA</span>
        </motion.div>

        {/* Middle 5-column layout */}
        <div className="hp-footer__mid">
          <div className="hp-footer__brand-col">
            <p className="hp-footer__tagline">
              Smash burgers pressed one at a time in five kitchens across Albania.
            </p>
            <div className="hp-footer__socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-footer__social-btn"
                aria-label="Tirona on Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-footer__social-btn"
                aria-label="Tirona on TikTok"
              >
                <TikTokIcon size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-footer__social-btn"
                aria-label="Tirona on Facebook"
              >
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          <div className="hp-footer__cols">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="hp-footer__col">
                <h3 className="hp-footer__col-heading">{col.heading}</h3>
                <ul className="hp-footer__col-list">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleFooterLink(e, item.href)}
                        className="hp-footer__col-link"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="hp-footer__bottom">
          <div className="hp-footer__bottom-meta">
            <span className="hp-footer__copyright">
              © 2026 Tirona Burger Company
            </span>
            <span className="hp-footer__credit">
              Made by{' '}
              <a
                href="https://quolytech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hp-footer__quolytech"
              >
                Quolytech
              </a>
            </span>
          </div>
          <div className="hp-footer__legal-links">
            <Link to="/legal/privacy" className="hp-footer__legal-link">
              Privacy
            </Link>
            <Link to="/legal/terms" className="hp-footer__legal-link">
              Terms
            </Link>
            <Link to="/legal/imprint" className="hp-footer__legal-link">
              Imprint
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
