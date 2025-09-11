import React from 'react';
import { Sun, Cloud, CloudRain, CloudSun, Zap, CloudDrizzle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WeatherCondition } from '@/lib/types';

interface WeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

const SunnyIcon = ({ className }: { className?: string }) => (
  <Sun className={cn('animate-sun-rotate', className)} />
);

const CloudyIcon = ({ className }: { className?: string }) => (
  <div className={cn('relative', className)}>
    <Cloud className="absolute -top-2 -left-3 w-full h-full opacity-60 animate-cloud-drift" style={{ animationDelay: '-5s' }} />
    <Cloud className="w-full h-full animate-cloud-drift" />
  </div>
);

const PartlyCloudyIcon = ({ className }: { className?: string }) => (
  <div className={cn('relative', className)}>
    <Sun className="absolute top-0 left-0 w-3/4 h-3/4 animate-sun-rotate" style={{ animationDuration: '45s' }}/>
    <Cloud className="absolute bottom-0 right-0 w-3/4 h-3/4 animate-cloud-drift" />
  </div>
);

const RainyIcon = ({ className }: { className?: string }) => (
  <CloudRain className={cn('animate-cloud-drift', className)} style={{ animationDuration: '25s' }}/>
);

const StormyIcon = ({ className }: { className?: string }) => (
  <div className={cn('relative', className)}>
    <CloudDrizzle className="w-full h-full animate-cloud-drift" style={{ animationDuration: '30s' }}/>
    <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/3 w-1/2 h-1/2 text-yellow-300 opacity-0 animate-pulse" style={{ animationDuration: '1.5s', animationIterationCount: 'infinite' }} />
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
