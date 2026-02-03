import React from 'react';

const MarketView = ({ onBack }) => {
  const marketData = [
    { crop: 'Rice (Basmati)', price: '₹4,200', change: '+2.5%', trend: 'up', unit: 'per quintal' },
    { crop: 'Cotton', price: '₹7,500', change: '-1.2%', trend: 'down', unit: 'per quintal' },
    { crop: 'Wheat', price: '₹2,125', change: '+0.8%', trend: 'up', unit: 'per quintal' },
    { crop: 'Maize', price: '₹1,950', change: '+3.4%', trend: 'up', unit: 'per quintal' },
    { crop: 'Chilli', price: '₹18,000', change: '+5.2%', trend: 'up', unit: 'per quintal' },
  ];

  return (
    <div style={{ flex: 1, maxWidth: 1400, width: '100%', margin: '0 auto', padding: '20px 40px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'var(--accent-color)', 
            color: '#fff',
            border: 'none', 
            padding: '12px 20px', 
            borderRadius: 14, 
            cursor: 'pointer', 
            fontSize: 14, 
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)',
            transition: 'all 0.2s'
          }}
          onMouseOver={e => { e.currentTarget.style.transform = 'translateX(-4px)'; e.currentTarget.style.background = 'var(--accent-hover)'; }}
          onMouseOut={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.background = 'var(--accent-color)'; }}
        >
          <span style={{ fontSize: 18 }}>🏠</span> Home
        </button>
        <div style={{ background: 'var(--bg-secondary)', padding: '12px 20px', borderRadius: 14, boxShadow: '0 4px 6px var(--shadow-color)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6', animation: 'pulse-dot-blue 2s infinite' }}></div>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)' }}>Live Market Mandi Rates</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 30, flex: 1, minHeight: 0 }}>
        {/* Market Summary Card */}
        <div className="glass-card stagger-in" style={{ padding: 40, borderRadius: 35, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 30 }}>Market Summary</h3>
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: 25, borderRadius: 24, marginBottom: 25 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase' }}>Top Gainer Today</p>
            <h4 style={{ margin: '10px 0 5px 0', fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>Dry Red Chilli</h4>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#059669' }}>↑ 5.2% increase</p>
          </div>
          <div style={{ background: 'var(--bg-primary)', padding: 25, borderRadius: 24 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Market Sentiment</p>
            <h4 style={{ margin: '10px 0 5px 0', fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>Bullish 📈</h4>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: 'var(--text-secondary)', lineHeight: 1.5 }}>Overall prices across major Mandis in your region are showing an upward trend due to export demand.</p>
          </div>
        </div>

        {/* Detailed Rates Table */}
        <div className="glass-card stagger-in" style={{ padding: 35, borderRadius: 35, display: 'flex', flexDirection: 'column', overflow: 'hidden', animationDelay: '0.1s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
            <h3 style={{ fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>Live Rates</h3>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>Last updated: Just now</span>
          </div>
          
          <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {marketData.map((m, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  padding: '20px 25px', 
                  background: 'var(--bg-primary)', 
                  borderRadius: 20,
                  border: '1px solid var(--border-color)',
                  transition: 'all 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                onMouseOut={e => e.currentTarget.style.background = 'var(--bg-primary)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
                    <div style={{ width: 45, height: 45, background: 'var(--bg-secondary)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                      {m.crop.includes('Rice') ? '🌾' : m.crop.includes('Cotton') ? '☁️' : m.crop.includes('Chilli') ? '🌶️' : '🌽'}
                    </div>
                    <div>
                      <p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>{m.crop}</p>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>{m.unit}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontSize: 18, fontWeight: 900, color: 'var(--text-primary)' }}>{m.price}</p>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: m.trend === 'up' ? '#059669' : '#dc2626' }}>
                      {m.trend === 'up' ? '↑' : '↓'} {m.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes pulse-dot-blue {
          0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
          100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
      `}</style>
    </div>
  );
};

export default MarketView;
