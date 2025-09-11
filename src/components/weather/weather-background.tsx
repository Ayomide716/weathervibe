'use client';

import { cn } from '@/lib/utils';
import type { WeatherCondition } from '@/lib/types';
import { memo } from 'react';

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
    <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500" />
  ),
  Cloudy: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-400 via-gray-500 to-slate-600" />
  ),
  'Partly Cloudy': () => (
    <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-gray-400 to-sky-500" />
  ),
  Rainy: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800">
        <Rain />
    </div>
  ),
  Stormy: () => (
    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-slate-900 to-black">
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
        'fixed inset-0 -z-10 transition-opacity duration-1000',
      )}
    >
      <Background />
    </div>
  );
}

export const WeatherBackground = memo(WeatherBackgroundComponent);
