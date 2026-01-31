import React from 'react';

const ErrorMessage = ({ children }) => (
  <div style={{ color: 'red', margin: '12px 0', textAlign: 'center', fontWeight: 500 }}>
    {children}
  </div>
);

export default ErrorMessage;
