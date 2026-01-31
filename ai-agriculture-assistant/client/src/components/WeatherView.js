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
  
  // Get one forecast per day (around noon)
  const forecastList = weatherData?.forecast?.list.filter(item => item.dt_txt.includes('12:00:00')) || [];

  return (
    <div className="stagger-in" style={{ 
      flex: 1, 
      width: '94%', 
      maxWidth: 1400,
      maxHeight: 850,
      margin: '20px auto', 
      padding: '25px 40px', 
      display: 'flex', 
      flexDirection: 'column', 
      overflow: 'hidden',
      position: 'relative',
      backgroundImage: 'url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: 40,
      boxShadow: '0 30px 60px rgba(0,0,0,0.4), inset 0 0 100px rgba(0,0,0,0.2)',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      {/* Premium Glass Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(15, 23, 42, 0.7) 100%)', zIndex: 0 }}></div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <button 
          onClick={onBack}
          style={{ 
            background: 'rgba(255, 255, 255, 0.15)', 
            color: '#fff',
            border: '1px solid rgba(255, 255, 255, 0.25)', 
            padding: '8px 18px', 
            borderRadius: 12, 
            cursor: 'pointer', 
            fontSize: 13, 
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s'
          }}
          onMouseOver={e => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          <span style={{ fontSize: 16 }}>🏠</span> Back
        </button>
        
        <div style={{ display: 'flex', gap: 10 }}>
            <input 
                type="text" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                placeholder="Search city..."
                style={{
                    padding: '8px 18px',
                    borderRadius: 12,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    fontSize: 13,
                    fontWeight: 600,
                    width: 220,
                    backdropFilter: 'blur(15px)',
                    color: '#fff'
                }}
                onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
            />
            <button 
                onClick={fetchWeather}
                style={{
                    background: '#10b981',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 20px',
                    borderRadius: 12,
                    cursor: 'pointer',
                    fontWeight: 800,
                    fontSize: 13,
                    transition: 'all 0.3s',
                    boxShadow: '0 5px 15px rgba(16, 185, 129, 0.3)'
                }}
                onMouseOver={e => e.currentTarget.style.background = '#059669'}
                onMouseOut={e => e.currentTarget.style.background = '#10b981'}
            >Update</button>
        </div>

        <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '8px 16px', borderRadius: 12, border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', gap: 8, backdropFilter: 'blur(10px)' }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', animation: 'pulse-dot 2s infinite' }}></div>
          <span style={{ fontSize: 11, fontWeight: 800, color: '#10b981', textTransform: 'uppercase' }}>Live Weather</span>
        </div>
      </div>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {displayData && (
      <div style={{ position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: '1.1fr 2fr', gap: 20, flex: 1, minHeight: 0, overflow: 'hidden', paddingBottom: 5 }}>
        {/* Current Weather Card */}
        <div style={{ 
          padding: 30, 
          borderRadius: 30, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center', 
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
          animation: 'slideInLeft 0.8s ease-out'
        }}>
          <div style={{ 
            background: 'rgba(16, 185, 129, 0.3)', 
            padding: '5px 14px', 
            borderRadius: 10, 
            fontSize: 10, 
            fontWeight: 900, 
            color: '#34d399',
            marginBottom: 8,
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>
            {selectedDay ? `${new Date(selectedDay.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}` : 'Live Now'}
          </div>
          <img src={getWeatherIcon(displayData.weather[0].icon)} alt={displayData.weather[0].description} style={{ width: 120, height: 120, filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.15))' }} />
          <h2 style={{ fontSize: 72, fontWeight: 900, color: '#fff', margin: '0 0 2px 0', letterSpacing: '-2px', textShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>{Math.round(displayData.main.temp)}°C</h2>
          <p style={{ fontSize: 20, fontWeight: 700, color: 'rgba(255,255,255,0.95)', margin: '0 0 30px 0', textTransform: 'capitalize' }}>
            {displayData.weather[0].description} - <span style={{ color: '#10b981' }}>{cityName}</span>
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%' }}>
            <div style={{ background: 'rgba(255,255,255,0.06)', padding: '15px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.1)' }}>
              <p style={{ margin: 0, fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Humidity</p>
              <p style={{ margin: '4px 0 0 0', fontSize: 22, fontWeight: 900, color: '#fff' }}>{displayData.main.humidity}%</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', padding: '15px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.1)' }}>
              <p style={{ margin: 0, fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Wind</p>
              <p style={{ margin: '4px 0 0 0', fontSize: 22, fontWeight: 900, color: '#fff' }}>{displayData.wind.speed} m/s</p>
            </div>
          </div>
        </div>

        {/* Forecast & Advisory */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 20,
          animation: 'slideInRight 0.8s ease-out'
        }}>
          <div style={{ 
            padding: 25, 
            borderRadius: 30, 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 20, fontWeight: 900, color: '#fff', margin: 0 }}>5-Day Forecast</h3>
                <button 
                    onClick={() => setSelectedDay(null)}
                    style={{ 
                        background: 'rgba(16, 185, 129, 0.15)', 
                        border: '1px solid rgba(16, 185, 129, 0.3)', 
                        color: '#34d399', 
                        fontSize: 10, 
                        fontWeight: 900, 
                        padding: '6px 14px',
                        borderRadius: 8,
                        cursor: 'pointer',
                        opacity: selectedDay ? 1 : 0,
                        pointerEvents: selectedDay ? 'auto' : 'none',
                        transition: 'all 0.3s'
                    }}
                >Reset to Live</button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flex: 1 }}>
              {forecastList.map((f, i) => {
                const isSelected = selectedDay === f;
                return (
                <div 
                  key={i} 
                  onClick={() => setSelectedDay(f)}
                  style={{ 
                    flex: 1, 
                    background: isSelected ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'rgba(255,255,255,0.04)', 
                    color: '#fff',
                    padding: '15px 5px', 
                    borderRadius: 20, 
                    textAlign: 'center',
                    border: isSelected ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                    boxShadow: isSelected ? '0 8px 15px rgba(16, 185, 129, 0.25)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                  onMouseOver={e => { if (!isSelected) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; } }}
                  onMouseOut={e => { if (!isSelected) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; } }}
                >
                  <p style={{ margin: '0 0 8px 0', fontSize: 10, fontWeight: 900, opacity: isSelected ? 1 : 0.6, textTransform: 'uppercase' }}>
                    {new Date(f.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                  </p>
                  <img src={getWeatherIcon(f.weather[0].icon)} alt={f.weather[0].description} style={{ width: 50, height: 50, margin: '0 auto' }} />
                  <p style={{ margin: '8px 0 0 0', fontSize: 18, fontWeight: 900 }}>{Math.round(f.main.temp)}°</p>
                </div>
              )})}
            </div>
          </div>

          <div style={{ 
            padding: 25, 
            borderRadius: 30, 
            color: '#fff', 
            display: 'flex', 
            gap: 20, 
            alignItems: 'center',
            background: 'rgba(15, 23, 42, 0.8)', 
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 15px 35px rgba(0,0,0,0.3)'
          }}>
            <div style={{ fontSize: 40, filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.5))' }}>💡</div>
            <div>
              <h4 style={{ margin: '0 0 5px 0', fontSize: 16, fontWeight: 900, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Farming Advisory</h4>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 500, opacity: 0.9, lineHeight: 1.4 }}>
                {displayData.main.temp > 30 ? 
                    "High temperatures detected. Increase irrigation frequency for moisture-sensitive crops like Rice." : 
                    displayData.weather[0].main === 'Rain' ? 
                    "Rainfall expected. Postpone any fertilizer or pesticide applications to avoid runoff." :
                    "Ideal conditions for general field work. Monitor soil moisture regularly."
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
