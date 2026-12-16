import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO_ASSETS, ORDER_ONLINE_URL } from '../data/hotpressData';
import { HP_EASE } from './MotionPrimitives';
import './Hero.css';

export function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const centerBurgerY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const sideBurgersY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const scrollToMenu = (e) => {
    e.preventDefault();
    const menuEl = document.getElementById('menu');
    if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" ref={heroRef} className="hp-hero">
      {/* Background slate / griddle texture */}
      <motion.div className="hp-hero__bg-wrap" style={{ y: bgY }} aria-hidden="true">
        <img
          src={HERO_ASSETS.background}
          alt=""
          className="hp-hero__bg-img"
        />
        <div className="hp-hero__bg-scrim" />
      </motion.div>

      <div className="hp-hero__content hp-container">
        <motion.p
          className="hp-eyebrow hp-hero__eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: HP_EASE }}
        >
          SMASH BURGERS FROM FIVE KITCHENS IN ALBANIA
        </motion.p>

        <h1 className="hp-hero__title">
          <motion.span
            className="hp-hero__title-line"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: HP_EASE }}
          >
            BURGERS UNDER
          </motion.span>
          <motion.span
            className="hp-hero__title-line hp-hero__title-line--accent"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: HP_EASE }}
          >
            PRESSURE.
          </motion.span>
        </h1>

        <motion.div
          className="hp-hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: HP_EASE }}
        >
          <a
            href={ORDER_ONLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hp-btn hp-btn--primary hp-btn--lg"
          >
            Order online
          </a>
          <a
            href="#menu"
            onClick={scrollToMenu}
            className="hp-btn hp-btn--glass hp-btn--lg"
          >
            See the menu
          </a>
        </motion.div>

        {/* Three overlapping hero burgers + rising steam */}
        <div className="hp-hero__stage">
          <div className="hp-hero__glow" aria-hidden="true" />

          <div className="hp-hero__steam-wrap" aria-hidden="true">
            <motion.img
              src={HERO_ASSETS.steamPrimary}
              alt=""
              className="hp-hero__steam hp-hero__steam--1"
              animate={{
                y: [8, -22, 8],
                opacity: [0.18, 0.42, 0.18],
                scale: [0.96, 1.05, 0.96],
              }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.img
              src={HERO_ASSETS.steamSecondary}
              alt=""
              className="hp-hero__steam hp-hero__steam--2"
              animate={{
                y: [4, -28, 4],
                opacity: [0.12, 0.34, 0.12],
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 7.8,
                delay: 1.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>

          <motion.div
            className="hp-hero__burger hp-hero__burger--left"
            style={{ y: sideBurgersY }}
            initial={{ opacity: 0, x: -30, y: 40, rotate: -6 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: -4 }}
            transition={{ duration: 0.85, delay: 0.42, ease: HP_EASE }}
          >
            <img src={HERO_ASSETS.leftBurger.src} alt={HERO_ASSETS.leftBurger.name} />
          </motion.div>

          <motion.div
            className="hp-hero__burger hp-hero__burger--center"
            style={{ y: centerBurgerY }}
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.34, ease: HP_EASE }}
          >
            <img src={HERO_ASSETS.centerBurger.src} alt={HERO_ASSETS.centerBurger.name} />
          </motion.div>

          <motion.div
            className="hp-hero__burger hp-hero__burger--right"
            style={{ y: sideBurgersY }}
            initial={{ opacity: 0, x: 30, y: 40, rotate: 6 }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 4 }}
            transition={{ duration: 0.85, delay: 0.46, ease: HP_EASE }}
          >
            <img src={HERO_ASSETS.rightBurger.src} alt={HERO_ASSETS.rightBurger.name} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
