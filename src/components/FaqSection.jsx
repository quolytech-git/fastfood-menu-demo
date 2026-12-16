import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../data/hotpressData';
import { FaqBurgerIcon } from './Icons';
import { HP_EASE, Reveal } from './MotionPrimitives';
import './FaqSection.css';

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="hp-faq">
      <div className="hp-container">
        <div className="hp-faq__layout">
          <Reveal className="hp-faq__left">
            <h2 className="hp-display-h2">
              WHAT GUESTS{' '}
              <span className="hp-display-h2--accent">ASK US MOST.</span>
            </h2>
            <p className="hp-faq__subtitle">
              Anything else? The team at every counter is happy to help, and so
              is our inbox.
            </p>
            <a
              href="mailto:hello@hotpress.example"
              className="hp-btn hp-btn--outline hp-btn--lg hp-faq__cta"
            >
              Write to us
            </a>
          </Reveal>

          <div className="hp-faq__list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`hp-faq__item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="hp-faq__trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="hp-faq__question">{item.question}</span>
                    <span className="hp-faq__icon-circle" aria-hidden="true">
                      <FaqBurgerIcon
                        size={20}
                        color={isOpen ? '#0b0c0e' : '#f5f2ea'}
                        isOpen={isOpen}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: HP_EASE }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="hp-faq__answer">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
