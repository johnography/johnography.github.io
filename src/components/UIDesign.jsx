import React, { useRef, useState } from 'react';
import './UIDesign.css';

const DEFAULT_LIGHT = { x: -0.7, y: -0.7 };

const tokens = [
  { name: 'Cool light', value: '#6ecff6' },
  { name: 'Warm shadow', value: '#f7931d' },
  { name: 'Surface', value: '#2c3e50' },
  { name: 'Text', value: '#ecf0f1' },
];

export default function UIDesign() {
  const stageRef = useRef(null);
  const [light, setLight] = useState(DEFAULT_LIGHT);
  const [active, setActive] = useState(false);

  function onMove(e) {
    const r = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    setLight({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
    setActive(true);
  }

  function onLeave() {
    setLight(DEFAULT_LIGHT);
    setActive(false);
  }

  const style = {
    '--lx': light.x,
    '--ly': light.y,
    '--px': `${((light.x + 1) / 2) * 100}%`,
    '--py': `${((light.y + 1) / 2) * 100}%`,
  };

  return (
    <>
      <h2>UI Design</h2>
      <div className="container neushadow">
        <p>
          Every panel on this site is lit by two imaginary lights. A cool cyan light falls from the upper left, and a
          warm orange glow answers from the lower right, as if each element were lifted slightly off the page. The whole
          effect comes from a pair of layered CSS box-shadows, with no images or extra markup.
        </p>
        <p>
          It borrows from the teal-and-orange color grading used in film, from blockbusters to YouTube vlogs.
          Complementary cool and warm tones make edges glow and give depth to dark backgrounds.
        </p>

        <div
          className={`light-lab${active ? ' is-active' : ''}`}
          ref={stageRef}
          style={style}
          onPointerMove={onMove}
          onPointerLeave={onLeave}>
          <div className="light-lab__source" aria-hidden="true" />
          <div className="light-lab__card">
            <div className="light-lab__heading">// Example card</div>
            <p>Move your pointer around this area to move the light and watch the shadows follow.</p>
          </div>
        </div>

        <ul className="ui-tokens" aria-label="Design tokens">
          {tokens.map((t) => (
            <li key={t.name}>
              <span className="ui-tokens__chip" style={{ background: t.value }} />
              <span className="ui-tokens__name">{t.name}</span>
              <code className="ui-tokens__value">{t.value}</code>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
