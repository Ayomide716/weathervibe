import React from 'react';
import { Sun, Cloud, CloudRain, CloudSun, Zap, CloudDrizzle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WeatherCondition } from '@/lib/types';

interface WeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

const SunnyIcon = ({ className }: { className?: string }) => (
  <Sun className={cn(className)} />
);

const CloudyIcon = ({ className }: { className?: string }) => (
  <Cloud className={cn(className)} />
);

const PartlyCloudyIcon = ({ className }: { className?: string }) => (
  <CloudSun className={cn(className)} />
);

const RainyIcon = ({ className }: { className?: string }) => (
  <CloudRain className={cn(className)} />
);

const StormyIcon = ({ className }: { className?: string }) => (
  <div className={cn('relative', className)}>
    <CloudDrizzle className="w-full h-full" />
    <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 w-1/2 h-1/2 text-yellow-300" />
  </div>
);


export function WeatherIcon({ condition, className }: WeatherIconProps) {
  const commonClasses = "w-16 h-16";
  switch (condition) {
    case 'Sunny':
      return <SunnyIcon className={cn(commonClasses, 'text-yellow-400', className)} />;
    case 'Cloudy':
      return <CloudyIcon className={cn(commonClasses, 'text-gray-400', className)} />;
    case 'Partly Cloudy':
      return <PartlyCloudyIcon className={cn(commonClasses, 'text-yellow-400 dark:text-yellow-300', className)} />;
    case 'Rainy':
      return <RainyIcon className={cn(commonClasses, 'text-blue-400', className)} />;
    case 'Stormy':
        return <StormyIcon className={cn(commonClasses, 'text-gray-500', className)} />;
    default:
      return <Sun className={cn(commonClasses, 'text-yellow-400', className)} />;
  }
}
