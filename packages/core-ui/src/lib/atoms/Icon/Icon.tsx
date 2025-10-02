// packages/core-ui/src/lib/atoms/Icon/Icon.tsx

'use client';

import React from 'react';

type IconProps = {
  IconComponent: React.ElementType;
  className?: string;
};

function Icon({ IconComponent, className = '' }: IconProps) {
  const baseClasses = 'text-text-base w-6 h-6';

  return (
    <IconComponent 
      className={`${baseClasses} ${className}`} 
      aria-hidden="true" 
    />
  );
}

export { Icon };