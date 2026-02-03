import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

const WeatherView = ({ onBack }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line
  }, []);

  const fetchWeather = async () => {
    setLoading(true);
    setError('');
    setSelectedDay(null);
    try {
      console.log('Fetching weather for:', city);
      const res = await axios.get(`http://127.0.0.1:5000/api/weather?city=${city}`);
      setWeatherData(res.data);
    } catch (err) {
      console.error('Error details:', err);
      const msg = err.response?.data?.message || err.message || 'Failed to fetch live weather data';
      setError(`${msg}. Please ensure your backend server is running and restarted.`);
    }
    setLoading(false);
  };

  const getWeatherIcon = (iconCode) => `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  if (loading) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Loader />
    </div>
  );

  const current = weatherData?.current;
  const displayData = selectedDay || current;
  const cityName = weatherData?.current?.name;
  const countryName = weatherData?.current?.sys?.country;
  
  // Get daily forecasts (one per day)
  const forecastList = weatherData?.forecast?.list.filter((item, index) => index % 8 === 0).slice(0, 5) || [];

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
      {/* Dynamic Animated Background Overlay */}
      <div style={{ 
        position: 'absolute', 
        top: 0, left: 0, right: 0, bottom: 0, 
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, var(--bg-primary) 100%)', 
        zIndex: 0,
        opacity: 0.8
      }}></div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
        <button 
          type="button"
          onClick={onBack}
          style={{ 
            background: 'var(--bg-primary)', 
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)', 
            padding: '10px 22px', 
            borderRadius: 15, 
            cursor: 'pointer', 
            fontSize: 14, 
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s'
          }}
          onMouseOver={e => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.transform = 'translateX(-5px)'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'var(--bg-primary)'; e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.transform = 'translateX(0)'; }}
        >
          <span>←</span> Back to Home
        </button>
        
        <div style={{ display: 'flex', gap: 12 }}>
            <input 
                type="text" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city..."
                style={{
                    padding: '12px 24px',
                    borderRadius: 15,
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-primary)',
                    fontSize: 14,
                    fontWeight: 600,
                    width: 260,
                    color: 'var(--text-primary)',
                    outline: 'none',
                    transition: 'all 0.3s'
                }}
                onFocus={e => e.target.style.borderColor = 'var(--accent-color)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
            />
            <button 
                type="button"
                onClick={fetchWeather}
                style={{
                    background: 'var(--accent-color)',
                    color: '#fff',
                    border: 'none',
                    padding: '12px 28px',
                    borderRadius: 15,
                    cursor: 'pointer',
                    fontWeight: 900,
                    fontSize: 14,
                    transition: 'all 0.3s',
                    boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)'
                }}
                onMouseOver={e => { e.currentTarget.style.background = 'var(--accent-hover)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseOut={e => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.transform = 'scale(1)'; }}
            >Update Report</button>
        </div>

        <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '10px 20px', borderRadius: 15, border: '1px solid rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-color)' }}></div>
          <span style={{ fontSize: 12, fontWeight: 900, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>System Live</span>
        </div>
      </div>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {displayData && (
      <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: 25, flex: 1, minHeight: 0 }}>
        {/* Left: Highlight Panel */}
        <div style={{ 
          padding: 40, 
          borderRadius: 35, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 20px 50px var(--shadow-color)',
          animation: 'fadeInScale 0.8s ease-out',
          transition: 'all 0.3s ease'
        }}>
          <div style={{ 
            background: 'rgba(16, 185, 129, 0.2)', 
            padding: '6px 16px', 
            borderRadius: 10, 
            fontSize: 11, 
            fontWeight: 900, 
            color: 'var(--accent-color)',
            marginBottom: 10,
            textTransform: 'uppercase'
          }}>
            {selectedDay ? `${new Date(selectedDay.dt * 1000).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}` : 'Current Weather'}
          </div>
          <img src={getWeatherIcon(displayData.weather[0].icon)} alt={displayData.weather[0].description} style={{ width: 140, height: 140, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.2))' }} />
          <h2 style={{ fontSize: 84, fontWeight: 900, color: 'var(--text-primary)', margin: '0', letterSpacing: '-4px' }}>{Math.round(displayData.main.temp)}°C</h2>
          <p style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', margin: '5px 0 40px 0', textTransform: 'capitalize', opacity: 0.9 }}>
            {displayData.weather[0].description}
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15, width: '100%' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: 25, border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Humidity</p>
              <p style={{ margin: '5px 0 0 0', fontSize: 26, fontWeight: 900, color: 'var(--text-primary)' }}>{displayData.main.humidity}%</p>
            </div>
            <div style={{ background: 'var(--bg-secondary)', padding: '20px', borderRadius: 25, border: '1px solid var(--border-color)', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: 11, fontWeight: 800, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Wind Speed</p>
              <p style={{ margin: '5px 0 0 0', fontSize: 26, fontWeight: 900, color: 'var(--text-primary)' }}>{displayData.wind.speed} m/s</p>
            </div>
          </div>
        </div>

        {/* Right: Data & Insights */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 25,
          minHeight: 0
        }}>
          {/* 5-Day Strip */}
          <div style={{ 
            padding: 30, 
            borderRadius: 35, 
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 20, fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>Extended Forecast</h3>
                <button 
                    type="button"
                    onClick={() => setSelectedDay(null)}
                    style={{ 
                        background: 'transparent', 
                        border: '1px solid var(--accent-color)', 
                        color: 'var(--accent-color)', 
                        fontSize: 11, 
                        fontWeight: 900, 
                        padding: '6px 14px',
                        borderRadius: 10,
                        cursor: 'pointer',
                        opacity: selectedDay ? 1 : 0,
                        transition: 'all 0.3s'
                    }}
                >Reset View</button>
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between' }}>
              {forecastList.map((f, i) => {
                const isSelected = selectedDay === f;
                return (
                <div 
                  key={i} 
                  onClick={() => setSelectedDay(f)}
                  style={{ 
                    flex: 1, 
                    background: isSelected ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'var(--bg-secondary)', 
                    padding: '20px 10px', 
                    borderRadius: 25, 
                    textAlign: 'center',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    transform: isSelected ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: isSelected ? '0 15px 30px rgba(16, 185, 129, 0.3)' : 'none'
                  }}
                >
                  <p style={{ margin: 0, fontSize: 11, fontWeight: 900, color: isSelected ? '#fff' : 'var(--text-secondary)', textTransform: 'uppercase' }}>
                    {new Date(f.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                  </p>
                  <img src={getWeatherIcon(f.weather[0].icon)} alt="weather" style={{ width: 50, height: 50 }} />
                  <p style={{ margin: 0, fontSize: 20, fontWeight: 900, color: isSelected ? '#fff' : 'var(--text-primary)' }}>{Math.round(f.main.temp)}°</p>
                </div>
              )})}
            </div>
          </div>

          {/* Smart Advisory */}
          <div style={{ 
            padding: 35, 
            borderRadius: 35, 
            flex: 1,
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, var(--bg-secondary) 100%)', 
            border: '1px solid rgba(16, 185, 129, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: 25,
            transition: 'all 0.3s ease'
          }}>
            <div style={{ fontSize: 56 }}>🌾</div>
            <div>
              <h4 style={{ margin: '0 0 10px 0', fontSize: 18, fontWeight: 900, color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>Precision Advice</h4>
              <p style={{ margin: 0, fontSize: 16, color: 'var(--text-primary)', opacity: 0.9, lineHeight: 1.6, fontWeight: 500 }}>
                {displayData.main.temp > 30 ? 
                    "Heat stress alert! Ensure optimal irrigation for crops like Paddy. Best time for watering: Before 9 AM or after 5 PM." : 
                    displayData.weather[0].main === 'Rain' ? 
                    "Precipitation imminent. Stop all chemical sprays immediately to prevent waste. Check drainage channels in Cotton fields." :
                    "Favorable climate for field maintenance. Consider light top-dressing of fertilizers if soil moisture is adequate."
                }
              </p>
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

export default WeatherView;
