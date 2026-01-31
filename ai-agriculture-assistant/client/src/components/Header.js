import React from 'react';

const Header = () => (
  <header className="no-print header-dark-glass" style={{ 
    padding: '12px 60px', 
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <div className="beautiful-logo" style={{ 
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        width: 56,
        height: 56,
        borderRadius: 18,
        position: 'relative',
        boxShadow: '0 12px 24px rgba(0,0,0,0.4)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* AI Tech Gear (Animated) */}
          <circle cx="12" cy="12" r="8" className="gear-anim" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" strokeDasharray="2 2" />
          
          {/* Detailed Farmer Hat */}
          <path d="M4 15.5C4 15.5 6 14.5 12 14.5C18 14.5 20 15.5 20 15.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M7 14.5V13C7 10.2386 9.23858 8 12 8C14.7614 8 17 10.2386 17 13V14.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
          
          {/* Smart Leaf (Animated) */}
          <path className="leaf-anim" d="M12 4C12 4 12 1 15 1C15 4 12 4 12 4Z" fill="#10b981" />
          
          {/* Facial Silhouette */}
          <circle cx="12" cy="17.5" r="2.5" stroke="#fff" strokeWidth="1.2"/>
          
          {/* Wheat Tools */}
          <path d="M18 6L21 3M18 6L16 4M18 6V10" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
          <path d="M6 6L3 3M6 6L8 4M6 6V10" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
        </svg>
        
        {/* Glow Effect */}
        <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: 18, background: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
      </div>
      <div>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, letterSpacing: '-1px' }}>Agro<span style={{ color: '#10b981' }}>AI</span></h1>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '3px', opacity: 0.9 }}>Digital Agriculture</p>
      </div>
    </div>
    
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.03)', padding: '8px 16px', borderRadius: 50, border: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', animation: 'pulse-dot 2s infinite', boxShadow: '0 0 10px #10b981' }}></div>
      <span style={{ fontSize: 11, fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Core System Active</span>
    </div>
  </header>
);

export default Header;
