import React, { useState, useEffect } from 'react';

const CommunityView = ({ onBack }) => {
  const [activeUsers, setActiveUsers] = useState(0);
  const [discussions, setDiscussions] = useState([
    { id: 1, user: "Mahesh K.", crop: "Paddy", location: "Andhra Pradesh", message: "Successfully controlled stem borer using the AI suggestion! Yield looks promising.", time: "2 mins ago", likes: 24 },
    { id: 2, user: "Rajesh S.", crop: "Cotton", location: "Maharashtra", message: "Anyone seeing whitefly issues in Vidarbha region? Need advice on organic control.", time: "15 mins ago", likes: 12 },
    { id: 3, user: "Suresh P.", crop: "Chilli", location: "Guntur", message: "Market prices for Teja variety are up by 5% today. Good time to harvest.", time: "45 mins ago", likes: 45 },
    { id: 4, user: "Anand B.", crop: "Maize", location: "Karnataka", message: "The weather alert helped me save my harvest from unexpected rains. Thanks AgroAI!", time: "1 hour ago", likes: 38 },
  ]);

  useEffect(() => {
    // Simulate real-time active users
    const baseUsers = 1240;
    setActiveUsers(baseUsers + Math.floor(Math.random() * 50));
    
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="stagger-in" style={{ 
      flex: 1, 
      width: '98%', 
      maxWidth: 1300,
      height: 'calc(100vh - 120px)',
      margin: '0 auto', 
      padding: '20px 30px', 
      display: 'flex', 
      flexDirection: 'column', 
      overflow: 'hidden',
      position: 'relative',
      background: 'var(--bg-secondary)',
      backdropFilter: 'blur(30px)',
      borderRadius: 40,
      boxShadow: '0 40px 100px var(--shadow-color)',
      border: '1px solid var(--border-color)',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'var(--accent-color)', 
            color: '#0f172a',
            border: 'none', 
            padding: '12px 24px', 
            borderRadius: 15, 
            cursor: 'pointer', 
            fontSize: 14, 
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            transition: 'all 0.3s'
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'translateX(-5px)'}
          onMouseOut={e => e.currentTarget.style.transform = 'translateX(0)'}
        >
          <span>←</span> Back to Home
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 15, background: 'rgba(16, 185, 129, 0.1)', padding: '10px 20px', borderRadius: 15, border: '1px solid var(--glass-border)' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#00ff9d', boxShadow: '0 0 15px #00ff9d', animation: 'pulse-soft 2s infinite' }}></div>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--text-primary)' }}>{activeUsers.toLocaleString()} Farmers Online</span>
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 30, flex: 1, minHeight: 0 }}>
        {/* Left: Community Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto', paddingRight: 10 }} className="custom-scroll">
          <h3 style={{ fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 5 }}>Farmer Insights</h3>
          {discussions.map(post => (
            <div key={post.id} className="glass-card" style={{ padding: 25, borderRadius: 25, border: '1px solid var(--glass-border)', background: 'var(--glass-bg)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 15 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 45, height: 45, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-color) 0%, #3b82f6 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                    {post.user[0]}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: 'var(--text-primary)' }}>{post.user}</h4>
                    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>{post.location} • {post.crop}</p>
                  </div>
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>{post.time}</span>
              </div>
              <p style={{ margin: '0 0 20px 0', fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.6, fontWeight: 500 }}>{post.message}</p>
              <div style={{ display: 'flex', gap: 20 }}>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--accent-color)', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                  ❤️ {post.likes}
                </button>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                  💬 Reply
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Expert Advice & Top Contributors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 25 }}>
          <div className="glass-card" style={{ padding: 30, borderRadius: 30, background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, var(--bg-primary) 100%)', border: '1px solid var(--accent-color)' }}>
            <h4 style={{ margin: '0 0 15px 0', fontSize: 18, fontWeight: 900, color: 'var(--accent-color)', textTransform: 'uppercase' }}>Expert Verified</h4>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.6, fontWeight: 500 }}>
              "Current humidity levels in South India are ideal for Blast disease in Paddy. Ensure proper spacing and avoid excessive Nitrogen."
            </p>
            <p style={{ margin: '15px 0 0 0', fontSize: 12, fontWeight: 800, color: 'var(--accent-color)' }}>— Dr. Aruna, Plant Pathologist</p>
          </div>

          <div className="glass-card" style={{ padding: 30, borderRadius: 30, background: 'var(--glass-bg)' }}>
            <h4 style={{ margin: '0 0 20px 0', fontSize: 18, fontWeight: 900, color: 'var(--text-primary)' }}>Top Contributors</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              {[
                { name: "Vikram Singh", points: 1240, badge: "🏆" },
                { name: "Priya Lakshmi", points: 980, badge: "⭐" },
                { name: "Abdul Ghani", points: 850, badge: "🌱" }
              ].map((user, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 18 }}>{user.badge}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{user.name}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-color)' }}>{user.points} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityView;