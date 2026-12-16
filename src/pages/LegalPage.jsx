import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LEGAL_PAGES } from '../data/hotpressData';
import { HP_EASE } from '../components/MotionPrimitives';
import './LegalPage.css';

function renderLegalBody(body) {
  const urlRegex = /(https:\/\/[^\s]+)/g;
  const parts = body.split(urlRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('https://')) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="hp-legal__inline-link"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

export function LegalPage({ type }) {
  const page = LEGAL_PAGES[type] || LEGAL_PAGES.privacy;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = page.pageTitle;
    return () => {
      document.title = 'Tirona · Smash burgers under pressure';
    };
  }, [page.pageTitle]);

  return (
    <main className="hp-legal">
      <div className="hp-container hp-legal__container">
        <motion.div
          className="hp-legal__header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: HP_EASE }}
        >
          <Link to="/" className="hp-legal__back">
            ← Back to Tirona
          </Link>
          <p className="hp-eyebrow">{page.eyebrow}</p>
          <h1 className="hp-display-h2 hp-legal__title">{page.title}</h1>
          <p className="hp-legal__lead">{page.lead}</p>
          <p className="hp-legal__meta">{page.meta}</p>
        </motion.div>

        <div className="hp-legal__sections">
          {page.sections.map((section) => (
            <section key={section.heading} className="hp-legal__section">
              <h2 className="hp-legal__section-heading">{section.heading}</h2>
              <p className="hp-legal__section-body">{renderLegalBody(section.body)}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
