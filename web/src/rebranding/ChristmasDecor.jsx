'use client';

import React, { useEffect, useMemo, useState } from 'react';
import './christmas.css';

function daysUntilChristmas() {
  const now = new Date();
  const christmas = new Date(now.getFullYear(), 11, 25);
  const diff = Math.ceil((christmas - now) / 86400000);
  return diff;
}

function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: (i * 37.7 + 11) % 100,
        size: 4 + ((i * 7) % 6),
        duration: 9 + ((i * 13) % 9),
        delay: -((i * 29) % 14),
        sway: 14 + ((i * 11) % 22),
        opacity: 0.45 + ((i * 7) % 5) / 10,
      })),
    []
  );
  return (
    <div className="christmas-snow" aria-hidden="true">
      {flakes.map((flake, i) => (
        <i
          key={i}
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            '--sway': `${flake.sway}px`,
          }}
        />
      ))}
    </div>
  );
}

export function ChristmasDecor() {
  const [daysLeft, setDaysLeft] = useState(null);
  useEffect(() => {
    setDaysLeft(daysUntilChristmas());
  }, []);
  const message =
    daysLeft === null
      ? '🎄 Natal Amélia — Boas festas!'
      : daysLeft > 0
        ? `🎄 Faltam ${daysLeft} dia${daysLeft === 1 ? '' : 's'} para o Natal — o melhor presente é cuidar de quem você ama`
        : daysLeft === 0
          ? '🎄 Feliz Natal! Hoje é dia de celebrar com quem você ama'
          : '🎄 Boas festas! Que o ano novo traga saúde para você e sua família';
  return (
    <>
      <div className="christmas-ribbon" role="note">
        <span>{message}</span>
      </div>
      <Snowfall />
    </>
  );
}
