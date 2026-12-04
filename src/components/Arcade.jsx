import React from 'react';
import '../css/arcade.css';

// Row of marquee light bulbs; alternating bulbs chase via CSS.
export function Bulbs({ count = 14 }) {
  return (
    <div className="arcade-bulbs" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="bulb" />
      ))}
    </div>
  );
}

export function Marquee({ title, subtitle }) {
  return (
    <div className="arcade-marquee">
      <Bulbs />
      <div className="arcade-marquee__title">{title}</div>
      {subtitle && <div className="arcade-marquee__subtitle">{subtitle}</div>}
      <Bulbs />
    </div>
  );
}

// Big round plastic arcade push button in a dark bezel.
export function ArcadeButton({ color = 'orange', onClick, disabled, children, label }) {
  return (
    <span className="arcade-button-bezel">
      <button
        type="button"
        className={`arcade-button arcade-button--${color}`}
        onClick={onClick}
        disabled={disabled}
        aria-label={label}>
        <span className="arcade-button__text">{children}</span>
      </button>
    </span>
  );
}
