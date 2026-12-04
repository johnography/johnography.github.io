import React, { useEffect, useRef } from 'react';
import { Marquee, ArcadeButton } from './Arcade';
import './Canvas.css';

const CYAN = [110, 207, 246];
const ORANGE = [247, 147, 29];
const LINK_DISTANCE = 110;
const targetCount = (w, h) => Math.max(30, Math.round((w * h) / 3000));
const POINTER_DISTANCE = 160;

const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

function makeParticle(width, height, x, y, speed = 0.4) {
  const angle = Math.random() * Math.PI * 2;
  const velocity = speed * (0.5 + Math.random());
  return {
    x: x === undefined ? Math.random() * width : x,
    y: y === undefined ? Math.random() * height : y,
    vx: Math.cos(angle) * velocity,
    vy: Math.sin(angle) * velocity,
    r: 1.5 + Math.random() * 1.5,
  };
}

export default function Canvas() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({ particles: [], pointer: null, width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = null;
    let visible = true;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const width = wrap.clientWidth;
      const height = Math.max(240, Math.round(width * 0.45));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.width = width;
      state.height = height;
      const target = targetCount(width, height);
      while (state.particles.length < target) state.particles.push(makeParticle(width, height));
      state.particles.length = Math.min(state.particles.length, target + 40);
      if (reduceMotion) draw();
    }

    function step() {
      const { particles, width, height, pointer } = state;
      for (const p of particles) {
        if (pointer) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < POINTER_DISTANCE && d > 1) {
            p.vx += (dx / d) * 0.02;
            p.vy += (dy / d) * 0.02;
          }
        }
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 2) {
          p.vx *= 0.96;
          p.vy *= 0.96;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.min(Math.max(p.x, 0), width);
        p.y = Math.min(Math.max(p.y, 0), height);
      }
    }

    function draw() {
      const { particles, width, height, pointer } = state;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) {
            const t = (a.y + b.y) / 2 / height;
            ctx.strokeStyle = rgba(mix(CYAN, ORANGE, t), 0.6 * (1 - d / LINK_DISTANCE));
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < POINTER_DISTANCE) {
            ctx.strokeStyle = rgba(ORANGE, 0.8 * (1 - d / POINTER_DISTANCE));
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      ctx.shadowBlur = 8;
      for (const p of particles) {
        const color = mix(CYAN, ORANGE, p.y / height);
        ctx.shadowColor = rgba(color, 1);
        ctx.fillStyle = rgba(color, 0.95);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    function loop() {
      step();
      draw();
      frame = visible ? requestAnimationFrame(loop) : null;
    }

    function pointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function onMove(e) {
      state.pointer = pointerPos(e);
      if (reduceMotion) draw();
    }

    function onLeave() {
      state.pointer = null;
      if (reduceMotion) draw();
    }

    function onDown(e) {
      const { x, y } = pointerPos(e);
      for (let i = 0; i < 12; i++) state.particles.push(makeParticle(state.width, state.height, x, y, 2.5));
      const max = targetCount(state.width, state.height) + 40;
      if (state.particles.length > max) state.particles.splice(0, state.particles.length - max);
      if (reduceMotion) draw();
    }

    resize();
    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    if (resizeObserver) resizeObserver.observe(wrap);
    else window.addEventListener('resize', resize);

    const io =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !frame && !reduceMotion) frame = requestAnimationFrame(loop);
          })
        : null;
    if (io) io.observe(canvas);

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);

    if (!reduceMotion) frame = requestAnimationFrame(loop);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', resize);
      if (io) io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, []);

  function scatter() {
    const state = stateRef.current;
    for (const p of state.particles) {
      const angle = Math.random() * Math.PI * 2;
      p.vx = Math.cos(angle) * (2 + Math.random() * 3);
      p.vy = Math.sin(angle) * (2 + Math.random() * 3);
    }
  }

  return (
    <>
      <h2>Canvas</h2>
      <div className="container neushadow">
        <p>
          The HTML5 Canvas API draws pixels directly with JavaScript, which makes it ideal for animation, games, and
          visualizations with thousands of moving parts. This constellation is drawn fresh about 60 times a second
          inside a React component, using requestAnimationFrame and sharp rendering on high-density displays.
        </p>
        <p>Move your pointer over it to pull the stars toward you, and click or tap to add more.</p>
        <div className="arcade-cabinet arcade-cabinet--wide constellation-machine">
          <Marquee title="Constellation" subtitle="Reach out & touch the stars" />
          <div className="arcade-screen">
            <div className="arcade-screen__inner arcade-glass" ref={wrapRef}>
              <canvas ref={canvasRef} aria-label="Interactive animated constellation of glowing particles" role="img" />
            </div>
          </div>
          <div className="arcade-deck">
            <div className="arcade-plate">
              Move · pull stars
              <br />
              Tap · add stars
            </div>
            <ArcadeButton color="cyan" onClick={scatter} label="Scatter the stars">
              Scatter!
            </ArcadeButton>
          </div>
        </div>
      </div>
    </>
  );
}
