import React from 'react';

const Button = ({ children, ...props }) => (
  <button
    {...props}
    style={{
      background: '#388e3c',
      color: '#fff',
      padding: '12px 0',
      border: 'none',
      borderRadius: 6,
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: 16,
      boxShadow: '0 1px 4px rgba(44,62,80,0.06)',
      transition: 'background 0.2s',
      ...props.style
    }}
  >
    {children}
  </button>
);

export default Button;
