import React from 'react';
import Container from './Container';

export default function Section({
  id,
  children,
  className = '',
  hasTopBorder = true,
}) {
  return (
    <section
      id={id}
      className={`py-20 sm:py-28 lg:py-32 relative ${
        hasTopBorder ? 'border-t border-hairline' : ''
      } ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
