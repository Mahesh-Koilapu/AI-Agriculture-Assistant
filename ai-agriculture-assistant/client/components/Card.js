import React from 'react';

const Card = ({ children, style }) => (
  <div style={{
    background: '#fff',
    borderRadius: 10,
    boxShadow: '0 2px 8px rgba(44,62,80,0.08)',
    padding: 18,
    marginBottom: 16,
    ...style
  }}>
    {children}
  </div>
);

export default Card;
