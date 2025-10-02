// packages/core-ui/src/lib/atoms/Button/Button.tsx

'use client';

import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
};

function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`
        flex items-center justify-center
        rounded-lg
        px-4 py-2
        text-sm font-medium
        transition-colors duration-400
        bg-brand hover:bg-brand-hover
        text-text-base
        disabled:bg-surface-dark disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export { Button };