import React from 'react';

export default function Glass({
  children,
  level = '2', // '1' | '2' | '3'
  prismatic = false,
  className = '',
  as = 'div',
  ...props
}) {
  const Component = as;

  const glassClass =
    level === '1'
      ? 'glass-1 rounded-[14px]'
      : level === '3'
      ? 'glass-3 rounded-pane'
      : 'glass-2 rounded-pane';

  const prismaticClass = prismatic ? 'prismatic-pane' : '';

  return (
    <Component
      className={`${glassClass} ${prismaticClass} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
