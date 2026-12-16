import { MARQUEE_ITEMS } from '../data/hotpressData';
import { BurgerPressIcon } from './Icons';
import './Marquee.css';

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="hp-marquee__group" aria-hidden={hidden || undefined}>
      {MARQUEE_ITEMS.map((text, idx) => (
        <span key={`${text}-${idx}`} className="hp-marquee__item">
          <span className="hp-marquee__text">{text}</span>
          <BurgerPressIcon size={22} color="#0b0c0e" className="hp-marquee__sep" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="hp-marquee-wrapper" aria-label="Kitchen highlights">
      <div className="hp-marquee">
        <div className="hp-marquee__track">
          <MarqueeGroup />
          <MarqueeGroup hidden />
        </div>
      </div>
    </div>
  );
}
