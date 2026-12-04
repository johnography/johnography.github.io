import React, { useEffect, useRef, useState } from 'react';
import { Marquee, ArcadeButton } from './Arcade';
import './FortuneTeller.css';

const fortunes = [
  'Be brave when facing the competition.',
  'An exciting opportunity lies ahead of you.',
  'A routine task will turn into an enchanting adventure.',
  'Be true to your work, your word, and your friends.',
  'You will receive money from an unexpected source.',
  'Plan for many pleasures ahead.',
];

const THINK_MS = 1200;

export default function FortuneTeller() {
  const [fortune, setFortune] = useState(null);
  const [cardId, setCardId] = useState(0);
  const [thinking, setThinking] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function getFortune() {
    if (thinking) return;
    setThinking(true);
    timer.current = setTimeout(() => {
      setFortune((current) => {
        const choices = fortunes.filter((f) => f !== current);
        return choices[Math.floor(Math.random() * choices.length)];
      });
      setCardId((id) => id + 1);
      setThinking(false);
    }, THINK_MS);
  }

  return (
    <>
      <h2>Fortune Teller</h2>
      <div className="container neushadow">
        <div className="arcade-cabinet fortune-machine">
          <Marquee title="Fortunes · Forecasts" subtitle="Lucky charms & the dope on your horoscope" />

          <div className="ft-window arcade-glass">
            <div className="ft-stars" aria-hidden="true" />
            <div className={`ft-orb${thinking ? ' is-active' : ''}`} aria-hidden="true">
              <div className="ft-orb__mist" />
            </div>
            <div className="ft-pedestal" aria-hidden="true" />
            <div className="ft-status" aria-live="polite">
              {thinking ? 'Consulting the stars…' : 'Ask, and the orb shall answer'}
            </div>
          </div>

          <div className="arcade-deck">
            <div className="coin-slot" aria-hidden="true">
              <span className="coin-slot__slot" />
              <span className="coin-slot__label">25¢</span>
            </div>
            <div className="arcade-plate">
              Push the
              <br />
              button for
              <br />
              your fortune
            </div>
            <ArcadeButton onClick={getFortune} disabled={thinking} label="Push me for a fortune">
              Push me!
            </ArcadeButton>
          </div>

          <div className="ft-dispenser">
            <div className="ft-dispenser__slot" aria-hidden="true" />
            <div className="ft-dispenser__tray" aria-live="polite">
              {fortune ? (
                <div className="ft-card" key={cardId}>
                  <div className="ft-card__head">✦ Your fortune ✦</div>
                  <div className="ft-card__text">{fortune}</div>
                </div>
              ) : (
                <div className="ft-placeholder">Your fortune will appear here…</div>
              )}
            </div>
          </div>

          <div className="arcade-footer">Please come again!</div>
        </div>
      </div>
    </>
  );
}
