import React from 'react';

const Logo = ({ size = 56, animated = true }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
      <div className="beautiful-logo" style={{ 
        background: 'var(--bg-secondary)',
        width: size,
        height: size,
        borderRadius: 18,
        position: 'relative',
        boxShadow: '0 12px 24px var(--shadow-color)',
        border: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <svg width={size * 0.75} height={size * 0.75} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Animated Background Gear */}
          {animated && (
            <circle cx="12" cy="12" r="9" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="0.5" strokeDasharray="3 3">
              <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="20s" repeatCount="indefinite" />
            </circle>
          )}

          {/* Farmer Hat (Main Structure) */}
          <path d="M4 16C4 16 6 15 12 15C18 15 20 16 20 16" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M7 15V13C7 10.2386 9.23858 8 12 8C14.7614 8 17 10.2386 17 13V15" stroke="var(--text-primary)" strokeWidth="1.5" strokeLinecap="round"/>
          
          {/* Facial/Human Element */}
          <circle cx="12" cy="18" r="2" stroke="var(--text-primary)" strokeWidth="1.2" />

          {/* Farmer with Materials - Sickle & Wheat Grain */}
          <g className={animated ? "logo-tools" : ""}>
            {/* Sickle */}
            <path d="M18 6C18 6 16.5 5.5 15.5 7.5C14.5 9.5 16 11.5 16 11.5L18.5 14" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
            {/* Wheat Stalk */}
            <path d="M6 6L6 14" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M6 6L4.5 4.5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
            <path d="M6 8L7.5 6.5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
            <path d="M6 10L4.5 8.5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" />
            
            {animated && (
              <style>{`
                @keyframes toolMove {
                  0%, 100% { transform: translateY(0) rotate(0); }
                  50% { transform: translateY(-2px) rotate(8deg); }
                }
                .logo-tools { animation: toolMove 4s ease-in-out infinite; transform-origin: center; }
              `}</style>
            )}
          </g>

          {/* Glowing Smart Node */}
          <circle cx="12" cy="5" r="1.5" fill="#10b981">
            {animated && <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />}
          </circle>
          <path d="M12 6.5V8" stroke="#10b981" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>

        {/* Outer Glow Effect */}
        <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: 18, background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 80%)', pointerEvents: 'none' }}></div>
      </div>
      <div>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, letterSpacing: '-1px', color: 'var(--text-primary)' }}>Agro<span style={{ color: '#10b981' }}>AI</span></h1>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '3px', color: 'var(--text-secondary)' }}>Smart Farming</p>
      </div>
    </div>
  );
};

export default Logo;
