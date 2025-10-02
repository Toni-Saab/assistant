// packages/core-ui/src/lib/atoms/Input/Input.tsx

'use client';

import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`
        w-full 
        p-3 
        border-none
        outline-none 
        bg-transparent 
        text-text-base
        placeholder:text-text-muted
        focus:ring-0
        ${className}
      `}
      {...props}
    />
  );
}

export { Input };