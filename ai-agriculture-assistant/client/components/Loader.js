import React from 'react';

const Loader = () => (
  <div style={{ textAlign: 'center', margin: '24px 0' }}>
    <div style={{
      display: 'inline-block',
      width: 40,
      height: 40,
      border: '4px solid #388e3c',
      borderTop: '4px solid #fff',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }} />
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export default Loader;
