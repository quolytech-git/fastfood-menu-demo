import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PRESS_CHAPTERS } from '../data/hotpressData';
import './PressShowcase.css';

function StackLayer({ layer, scrollYProgress }) {
  const y = useTransform(
    scrollYProgress,
    [0.64, 0.89],
    [layer.offsetSpread, layer.offsetStacked]
  );
  const opacity = useTransform(scrollYProgress, [0.89, 0.94], [1, 0]);

  return (
    <motion.img
      src={layer.src}
      alt={layer.alt}
      className="hp-press__stack-layer"
      style={{
        y,
        opacity,
        zIndex: layer.zIndex,
        width: layer.width,
      }}
    />
  );
}

function ChapterSpecs({ specs }) {
  return (
    <div className="hp-press__specs">
      {specs.map((spec) => (
        <div key={spec.title} className="hp-press__spec">
          <div className="hp-press__spec-title">{spec.title}</div>
          <div className="hp-press__spec-sub">{spec.sub}</div>
        </div>
      ))}
    </div>
  );
}

export function PressShowcase() {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Smooth horizontal track translation with gentle dwell plateaus at each chapter
  const trackX = useTransform(
    scrollYProgress,
    [0, 0.14, 0.42, 0.58, 0.84, 1],
    ['0%', '0%', '-33.3333%', '-33.3333%', '-66.6667%', '-66.6667%']
  );

  // Word solid fill opacity per chapter
  const ballFillOpacity = useTransform(scrollYProgress, [0, 0.2, 0.36], [1, 1, 0.15]);
  const pressFillOpacity = useTransform(
    scrollYProgress,
    [0.24, 0.4, 0.6, 0.74],
    [0.15, 1, 1, 0.15]
  );
  const stackFillOpacity = useTransform(scrollYProgress, [0.64, 0.82, 1], [0.15, 1, 1]);

  // Chapter 1: BALL motion
  const ballFloatY = useTransform(scrollYProgress, [0, 0.28], [0, -16]);

  // Chapter 2: PRESS smash iron pressing down onto the lacy patty
  const pressIronY = useTransform(scrollYProgress, [0.32, 0.46, 0.6], [-48, -14, -18]);
  const pattyScaleX = useTransform(scrollYProgress, [0.36, 0.48], [0.94, 1.03]);

  // Chapter 3: Final assembled Double crossfade once layers compress
  const finishedBurgerOpacity = useTransform(scrollYProgress, [0.89, 0.95], [0, 1]);
  const finishedBurgerScale = useTransform(scrollYProgress, [0.89, 0.96], [0.95, 1]);

  const [ballChapter, pressChapter, stackChapter] = PRESS_CHAPTERS;

  return (
    <section id="press" ref={stageRef} className="hp-press" aria-labelledby="press-heading">
      <h2 id="press-heading" className="hp-sr-only">
        Ball, Press, Stack
      </h2>

      <div className="hp-press__sticky">
        <div className="hp-press__glow" aria-hidden="true" />

        <motion.div className="hp-press__track" style={{ x: trackX }}>
          {/* Chapter 1: BALL */}
          <div className="hp-press__chapter">
            <div className="hp-press__stage">
              <div className="hp-press__word-wrap" aria-hidden="true">
                <span className="hp-press__word hp-press__word--outline">
                  {ballChapter.word}
                </span>
                <motion.span
                  className="hp-press__word hp-press__word--fill"
                  style={{ opacity: ballFillOpacity }}
                >
                  {ballChapter.word}
                </motion.span>
              </div>

              <motion.div
                className="hp-press__visual hp-press__visual--ball"
                style={{ y: ballFloatY }}
              >
                <img src={ballChapter.image} alt={ballChapter.alt} />
              </motion.div>
            </div>

            <ChapterSpecs specs={ballChapter.specs} />
          </div>

          {/* Chapter 2: PRESS */}
          <div className="hp-press__chapter">
            <div className="hp-press__stage">
              <div className="hp-press__word-wrap" aria-hidden="true">
                <span className="hp-press__word hp-press__word--outline">
                  {pressChapter.word}
                </span>
                <motion.span
                  className="hp-press__word hp-press__word--fill"
                  style={{ opacity: pressFillOpacity }}
                >
                  {pressChapter.word}
                </motion.span>
              </div>

              <div className="hp-press__press-rig">
                <motion.img
                  src={pressChapter.steamLeft}
                  alt=""
                  aria-hidden="true"
                  className="hp-press__steam-left"
                  animate={{ x: [4, -22, 4], opacity: [0.25, 0.58, 0.25] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                />

                <motion.img
                  src={pressChapter.pressImage}
                  alt="Cast-iron smash burger press"
                  className="hp-press__iron"
                  style={{ y: pressIronY }}
                />

                <motion.img
                  src={pressChapter.pattyImage}
                  alt={pressChapter.alt}
                  className="hp-press__patty"
                  style={{ scaleX: pattyScaleX }}
                />
              </div>
            </div>

            <ChapterSpecs specs={pressChapter.specs} />
          </div>

          {/* Chapter 3: STACK */}
          <div className="hp-press__chapter">
            <div className="hp-press__stage">
              <div className="hp-press__word-wrap" aria-hidden="true">
                <span className="hp-press__word hp-press__word--outline">
                  {stackChapter.word}
                </span>
                <motion.span
                  className="hp-press__word hp-press__word--fill"
                  style={{ opacity: stackFillOpacity }}
                >
                  {stackChapter.word}
                </motion.span>
              </div>

              <motion.img
                src={stackChapter.steam}
                alt=""
                aria-hidden="true"
                className="hp-press__stack-steam"
                animate={{ y: [6, -16, 6], opacity: [0.2, 0.44, 0.2] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className="hp-press__stack-layers">
                {stackChapter.layers.map((layer) => (
                  <StackLayer
                    key={layer.id}
                    layer={layer}
                    scrollYProgress={scrollYProgress}
                  />
                ))}

                <motion.img
                  src={stackChapter.finishedImage}
                  alt="Finished stacked Double burger"
                  className="hp-press__stack-finished"
                  style={{
                    opacity: finishedBurgerOpacity,
                    scale: finishedBurgerScale,
                  }}
                />
              </div>
            </div>

            <ChapterSpecs specs={stackChapter.specs} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
