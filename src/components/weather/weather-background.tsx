'use client';

import { cn } from '@/lib/utils';
import type { WeatherCondition } from '@/lib/types';
import { memo, useEffect, useState } from 'react';

type WeatherBackgroundProps = {
  condition: WeatherCondition;
};

const Raindrop = ({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute top-0 w-px h-12 bg-gradient-to-b from-transparent via-blue-200/50 to-transparent"
    style={style}
  />
);

const Rain = () => {
    // Defer rendering until after mount to avoid hydration mismatch
    const [show, setShow] = useState(false);
    useEffect(() => {
        setShow(true);
    }, []);

    if (!show) {
        return null;
    }

    return (
        <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 50 }).map((_, i) => (
            <Raindrop
                key={i}
                style={{
                left: `${Math.random() * 100}%`,
                animation: `rain-fall ${Math.random() * 1 + 1}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
                }}
            />
            ))}
      </div>
    );
}

const Backgrounds = {
  Sunny: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-sky-600" />
  ),
  Cloudy: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-400 to-slate-600" />
  ),
  'Partly Cloudy': () => (
    <div className="absolute inset-0 bg-gradient-to-br from-sky-500 to-slate-500" />
  ),
  Rainy: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-600 to-gray-800">
        <Rain />
    </div>
  ),
  Stormy: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black">
        <Rain />
    </div>
  ),
};

function WeatherBackgroundComponent({ condition }: WeatherBackgroundProps) {
  const Background = Backgrounds[condition] || Backgrounds['Sunny'];

  return (
    <div
      aria-hidden="true"
      className={cn(
        'fixed inset-0 -z-10 transition-all duration-1000',
      )}
    >
      <Background />
    </div>
  );
}

export const WeatherBackground = memo(WeatherBackgroundComponent);
