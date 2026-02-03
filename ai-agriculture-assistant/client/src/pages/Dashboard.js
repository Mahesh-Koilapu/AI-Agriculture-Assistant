import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import WeatherView from '../components/WeatherView';
import MarketView from '../components/MarketView';
import CommunityView from '../components/CommunityView';
import Logo from '../components/Logo';

const crops = [
	"Rice", "Wheat", "Cotton", "Chilli", "Maize", "Sugarcane", "Soybean", "Groundnut", 
	"Mustard", "Sunflower", "Tobacco", "Jute", "Tea", "Coffee", "Rubber", "Coconut", 
	"Areca nut", "Black pepper", "Cardamom", "Ginger", "Turmeric", "Garlic", "Onion", 
	"Potato", "Tomato", "Brinjal", "Cabbage", "Cauliflower", "Lady finger", "Bitter gourd", 
	"Bottle gourd", "Pumpkin", "Watermelon", "Muskmelon", "Mango", "Banana", "Citrus", 
	"Guava", "Papaya", "Pomegranate", "Apple", "Grapes", "Strawberry", "Chickpea", 
	"Pigeon pea", "Mung bean", "Urad bean", "Lentil", "Peas", "Cumin", "Coriander", 
	"Fennel", "Fenugreek", "Barley", "Millet", "Sorghum", "Ragi", "Bajra", "Rubber",
	"Pineapple", "Jackfruit", "Custard Apple", "Sapodilla", "Cashew", "Walnut", "Almond",
	"Vanilla", "Cocoa", "Cloves", "Nutmeg", "Cinnamon", "Saffron", "Aloe Vera", "Ashwagandha",
	"Opium", "Hemp", "Mulberry", "Mushroom", "Bamboo", "Eucalyptus", "Teak", "Sandalwood"
];

const problems = [
	"Disease", "Pest", "Low yield", "Fertilizer guidance", "Crop Suggestion", 
	"Soil health", "Irrigation management", "Weed control", "Harvesting time", 
	"Post-harvest storage", "Weather impact", "Organic farming", "Seed quality", 
	"Cost estimation", "Market prices", "Growth issues", "Yellowing of leaves",
	"Stunted growth", "Root rot", "Fruit dropping", "Wilting", "Nutrient deficiency",
	"Water logging", "Soil salinity", "Frost damage", "Heat stress", "Bacterial blight",
	"Fungal infection", "Viral mosaic", "Stem borer", "Aphid infestation", "Whitefly attack",
	"Termite damage", "Soil acidity", "Potassium deficiency", "Iron chlorosis"
];

const languages = [
	"English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam", "Marathi", "Gujarati", 
	"Punjabi", "Bengali", "Odia", "Assamese", "Urdu", "Sanskrit", "Spanish", "French", 
	"German", "Italian", "Portuguese", "Russian", "Chinese", "Japanese", "Korean", 
	"Arabic", "Turkish", "Persian", "Dutch", "Polish", "Vietnamese", "Thai", 
	"Indonesian", "Malay", "Filipino", "Swahili", "Amharic", "Zulu", "Xhosa", 
	"Afrikaans", "Hebrew", "Greek"
];

const Dashboard = ({ token, setToken, theme, toggleTheme }) => {
	const [view, setView] = useState('home'); // 'home' or 'diagnosis'
	const [crop, setCrop] = useState('');
	const [problemType, setProblemType] = useState('');
	const [selectedLanguage, setSelectedLanguage] = useState('English');
	const [description, setDescription] = useState('');
	const [isListening, setIsListening] = useState(false);

	const startListening = () => {
		const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SpeechRecognition) {
			alert("Voice recognition is not supported in this browser. Please use Chrome.");
			return;
		}

		if (isListening) {
			window.recognitionInstance?.stop();
			setIsListening(false);
			return;
		}

		const recognition = new SpeechRecognition();
		window.recognitionInstance = recognition;
		
		recognition.lang = selectedLanguage === 'English' ? 'en-US' : 
						   selectedLanguage === 'Hindi' ? 'hi-IN' : 
						   selectedLanguage === 'Telugu' ? 'te-IN' : 'en-US';
		recognition.continuous = true;
		recognition.interimResults = true;

		recognition.onstart = () => {
			setIsListening(true);
		};

		recognition.onresult = (event) => {
			let finalTranscript = '';
			for (let i = event.resultIndex; i < event.results.length; ++i) {
				if (event.results[i].isFinal) {
					finalTranscript += event.results[i][0].transcript;
				}
			}
			if (finalTranscript) {
				setDescription(prev => prev ? prev + ' ' + finalTranscript : finalTranscript);
			}
		};

		recognition.onerror = (event) => {
			console.error("Speech recognition error:", event.error);
			setIsListening(false);
		};

		recognition.onend = () => {
			setIsListening(false);
		};

		recognition.start();
	};
	const [image, setImage] = useState(null);
	const [previewUrl, setPreviewUrl] = useState(null);
	const [response, setResponse] = useState('');
	const [reportMetadata, setReportMetadata] = useState({ crop: '', type: '' });
	const [history, setHistory] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const [showHistory, setShowHistory] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const fetchUserLang = async () => {
			try {
				const res = await axios.get('http://127.0.0.1:5000/api/auth/me', {
					headers: { Authorization: `Bearer ${token}` }
				});
				if (res.data.language) setSelectedLanguage(res.data.language);
			} catch (err) {}
		};
		fetchUserLang();
		fetchHistory();
		// eslint-disable-next-line
	}, []);

	const fetchHistory = async () => {
		try {
			const res = await axios.get('http://127.0.0.1:5000/api/query/history', {
				headers: { Authorization: `Bearer ${token}` }
			});
			setHistory(res.data);
		} catch (err) {
			if (err.response?.status === 401) {
				handleLogout();
			}
		}
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setImage(file);
			setPreviewUrl(URL.createObjectURL(file));
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		setResponse('');
		
		const formData = new FormData();
		formData.append('crop', crop);
		formData.append('problemType', problemType);
		formData.append('description', description);
		formData.append('language', selectedLanguage);
		if (image) {
			formData.append('image', image);
		}

		try {
			const res = await axios.post('http://127.0.0.1:5000/api/query/ask', formData, {
				headers: { 
					Authorization: `Bearer ${token}`
				}
			});
			setResponse(res.data.response);
			setReportMetadata({ crop, type: problemType });
			setCrop('');
			setProblemType('');
			setDescription('');
			setImage(null);
			setPreviewUrl(null);
			fetchHistory();
		} catch (err) {
			console.error('Error submitting query:', err);
			if (err.response?.status === 401) {
				handleLogout();
				return;
			}
			const errorMsg = err.response?.data?.message || err.response?.data?.error || 'Failed to get response. Please try again.';
			setError(errorMsg);
		}
		setLoading(false);
	};

	const handlePrint = () => {
		window.print();
	};

	useEffect(() => {
		// Ensure view starts at top when changed
		// window.scrollTo(0, 0);
	}, [view]);

	const handleLogout = () => {
		localStorage.removeItem('token');
		setToken(null);
		navigate('/login');
	};

	const FunctionCard = ({ title, desc, icon, primary, onClick }) => (
		<div 
			onClick={onClick}
			style={{ 
				background: primary ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'var(--bg-secondary)',
				color: primary ? '#fff' : 'var(--text-primary)',
				padding: '45px 32px',
				borderRadius: 35,
				boxShadow: primary ? '0 25px 50px rgba(16, 185, 129, 0.4)' : '0 25px 60px var(--shadow-color)',
				border: primary ? '1px solid rgba(255, 255, 255, 0.3)' : '1px solid var(--border-color)',
				cursor: 'pointer',
				transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
				backdropFilter: 'blur(30px)',
				position: 'relative',
				overflow: 'hidden'
			}}
			onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-15px) scale(1.03)'; e.currentTarget.style.background = primary ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'var(--bg-secondary)'; e.currentTarget.style.boxShadow = primary ? '0 30px 60px rgba(16, 185, 129, 0.5)' : '0 30px 70px var(--shadow-color)'; }}
			onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.background = primary ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'var(--bg-secondary)'; e.currentTarget.style.boxShadow = primary ? '0 25px 50px rgba(16, 185, 129, 0.4)' : '0 25px 60px var(--shadow-color)'; }}
		>
			<div style={{ fontSize: 48, marginBottom: 25, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' }}>{icon}</div>
			<h4 style={{ margin: '0 0 12px 0', fontSize: 24, fontWeight: 900, letterSpacing: '-0.5px', color: primary ? '#fff' : '#10b981' }}>{title}</h4>
			<p style={{ margin: 0, fontSize: 16, opacity: 0.9, lineHeight: 1.6, fontWeight: 500, color: primary ? '#fff' : 'var(--text-secondary)' }}>{desc}</p>
		</div>
	);

	const FeatureItem = ({ icon, text }) => (
		<div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
			<span style={{ fontSize: 20 }}>{icon}</span>
			<p style={{ margin: 0, fontSize: 15, color: 'var(--text-secondary)', fontWeight: 500 }}>{text}</p>
		</div>
	);

	return (
		<div style={{ 
			height: '100vh', 
			width: '100vw',
			background: 'var(--bg-primary)',
			backgroundImage: theme === 'light' ? 'radial-gradient(at 0% 0%, rgba(74, 222, 128, 0.05) 0, transparent 50%), radial-gradient(at 50% 0%, rgba(34, 197, 94, 0.05) 0, transparent 50%), radial-gradient(at 100% 0%, rgba(21, 128, 61, 0.05) 0, transparent 50%)' : 'none',
			display: 'flex', 
			flexDirection: 'column', 
			overflow: 'hidden',
			position: 'fixed',
			top: 0,
			left: 0,
			transition: 'background 0.3s ease'
		}}>
			
			<div key={view} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
				<>
				{view === 'weather' ? (
					<WeatherView onBack={() => setView('home')} />
				) : view === 'market' ? (
					<MarketView onBack={() => setView('home')} />
				) : view === 'community' ? (
					<CommunityView onBack={() => setView('home')} />
				) : view === 'home' ? (
				<div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
					<div style={{ 
						position: 'absolute', 
						top: 0, left: 0, right: 0, bottom: 0, 
						zIndex: 0, 
						overflow: 'hidden',
						pointerEvents: 'none'
					}}>
						<img 
							src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
							alt="AI Agriculture" 
							style={{ 
								width: '100%', 
								height: '100%', 
								objectFit: 'cover',
								filter: 'brightness(0.4) saturate(1.2)',
								animation: 'bg-zoom 60s linear infinite alternate',
								transformOrigin: 'center'
							}}
						/>
						{/* Multi-Layered Tech Overlay */}
						<div style={{ 
							position: 'absolute', 
							top: 0, left: 0, right: 0, bottom: 0, 
							background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(15, 23, 42, 0.7) 100%)',
							zIndex: 1 
						}}></div>
						<div style={{ 
							position: 'absolute', 
							top: 0, left: 0, right: 0, bottom: 0, 
							background: 'radial-gradient(circle at center, transparent 0%, rgba(15, 23, 42, 0.4) 100%)',
							zIndex: 2 
						}}></div>
					</div>

					<div className="custom-scroll" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', position: 'relative', zIndex: 1 }}>
						{/* Hero Section */}
						<div style={{ 
							minHeight: '60vh', 
							width: '100%', 
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							padding: '100px 20px',
							textAlign: 'center'
						}}>
							<h2 className="stagger-in" style={{ fontSize: 'min(96px, 12vw)', fontWeight: 900, color: '#fff', margin: '0 0 24px 0', letterSpacing: '-4px', textShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 30px rgba(16, 185, 129, 0.3)', lineHeight: 0.9 }}>AI in <span style={{ color: '#10b981', textShadow: '0 0 25px rgba(16, 185, 129, 0.8)' }}>Agriculture</span></h2>
							<p className="stagger-in" style={{ animationDelay: '0.1s', fontSize: 'min(24px, 5vw)', fontWeight: 600, color: '#fff', maxWidth: 900, margin: '0 auto', opacity: 0.95, lineHeight: 1.6, textShadow: '0 5px 15px rgba(0,0,0,0.5)' }}>Revolutionizing farming with next-generation AI diagnostics and precision insights.</p>
							<div className="stagger-in" style={{ animationDelay: '0.2s', marginTop: 50, display: 'flex', gap: 25 }}>
								<button onClick={() => setView('diagnosis')} style={{ padding: '20px 45px', borderRadius: 50, background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#fff', border: 'none', fontSize: 18, fontWeight: 900, cursor: 'pointer', boxShadow: '0 15px 35px rgba(16, 185, 129, 0.4)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-3px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>Start Diagnosis</button>
								<button onClick={() => setView('weather')} style={{ padding: '20px 45px', borderRadius: 50, background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', fontSize: 18, fontWeight: 900, cursor: 'pointer', backdropFilter: 'blur(20px)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}>View Weather</button>
							</div>
						</div>

						{/* Functions Section */}
						<div style={{ maxWidth: 1400, width: '100%', margin: '0 auto 60px', padding: '0 40px' }}>
							<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 30 }}>
								<div className="stagger-in" style={{ animationDelay: '0.2s' }}>
									<FunctionCard 
										title="Crop Diagnosis" 
										desc="Identify diseases and pests instantly using AI." 
										icon="🔍" 
										primary 
										onClick={() => setView('diagnosis')}
									/>
								</div>
								<div className="stagger-in" style={{ animationDelay: '0.3s' }}>
									<FunctionCard 
										title="Weather Insights" 
										desc="Local weather patterns and planting advice." 
										icon="🌦️" 
										onClick={() => setView('weather')}
									/>
								</div>
								<div className="stagger-in" style={{ animationDelay: '0.4s' }}>
									<FunctionCard 
										title="Market Trends" 
										desc="Real-time crop prices in your local Mandi." 
										icon="📈" 
										onClick={() => setView('market')}
									/>
								</div>
								<div className="stagger-in" style={{ animationDelay: '0.5s' }}>
									<FunctionCard 
										title="Community" 
										desc="Connect with other farmers and experts." 
										icon="🤝" 
										onClick={() => setView('community')}
									/>
								</div>
							</div>
						</div>

						<div className="stagger-in" style={{ animationDelay: '0.6s', maxWidth: 1400, width: '100%', margin: '0 auto', padding: '0 40px 60px' }}>
							<div className="glass-card" style={{ borderRadius: 48, padding: '60px 80px' }}>
								<div style={{ textAlign: 'center', marginBottom: 60 }}>
									<h3 style={{ fontSize: 40, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 16, letterSpacing: '-1px' }}>Why Farmers Trust <span style={{ color: '#10b981' }}>AgroAI</span></h3>
									<p style={{ color: 'var(--text-secondary)', fontSize: 18, fontWeight: 500, maxWidth: 600, margin: '0 auto' }}>Combining deep agricultural expertise with state-of-the-art AI technology.</p>
								</div>
								<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40 }}>
									<FeatureItem icon="🎯" text="98% accuracy in pest and disease identification." />
									<FeatureItem icon="🌐" text="Supports multiple regional languages for easy use." />
									<FeatureItem icon="⚡" text="Instant solutions derived from global agricultural data." />
									<FeatureItem icon="📈" text="Save and track your crop health history over time." />
								</div>
							</div>
						</div>
					</div>
				</div>
			) : (
				<div style={{ flex: 1, maxWidth: 1400, width: '100%', margin: '0 auto', padding: '20px 40px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
					
					{/* Top Status Bar */}
					<div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
						<div style={{ display: 'flex', alignItems: 'center', gap: 25 }}>
							<Logo size={48} />
							<div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
								<button 
								onClick={() => setView('home')}
								style={{ 
									background: '#2e7d32', 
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
									boxShadow: '0 4px 10px rgba(46, 125, 50, 0.2)',
									transition: 'all 0.2s'
								}}
								onMouseOver={e => { e.currentTarget.style.transform = 'translateX(-4px)'; e.currentTarget.style.background = '#1b5e20'; }}
								onMouseOut={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.background = '#2e7d32'; }}
							>
								<span style={{ fontSize: 18 }}>🏠</span> Home
							</button>
							<div style={{ background: 'var(--bg-secondary)', padding: '12px 20px', borderRadius: 14, boxShadow: '0 4px 6px var(--shadow-color)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 10 }}>
								<div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', animation: 'pulse-dot 2s infinite' }}></div>
								<span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)' }}>AI Expert Online</span>
							</div>
						</div>
					</div>
					
					<div style={{ display: 'flex', gap: 12 }}>
							<button 
								onClick={toggleTheme}
								style={{ 
									background: 'var(--bg-secondary)', 
									border: '1px solid var(--border-color)',
									borderRadius: 12, 
									padding: '10px 15px',
									fontSize: 18,
									cursor: 'pointer',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									transition: 'all 0.2s',
									boxShadow: '0 4px 12px var(--shadow-color)',
									color: 'var(--text-primary)'
								}}
								title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
							>
								{theme === 'light' ? '🌙' : '☀️'}
							</button>
							<button 
								onClick={() => setShowHistory(!showHistory)} 
								style={{ 
									background: 'var(--bg-secondary)', 
									border: '1px solid var(--border-color)',
									borderRadius: 12, 
									padding: '10px 24px',
									fontSize: 14,
									fontWeight: 700,
									color: 'var(--text-primary)',
									cursor: 'pointer',
									display: 'flex',
									alignItems: 'center',
									gap: 8,
									transition: 'all 0.2s'
								}}
								onMouseOver={e => e.currentTarget.style.background = 'var(--bg-primary)'}
								onMouseOut={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
							>
								📊 {showHistory ? 'Hide History' : 'Activity History'}
							</button>
							<button 
								onClick={handleLogout} 
								style={{ 
									background: 'var(--text-primary)', 
									border: 'none',
									borderRadius: 12, 
									padding: '10px 24px',
									fontSize: 14,
									fontWeight: 700,
									color: 'var(--bg-primary)',
									cursor: 'pointer',
									boxShadow: '0 4px 12px var(--shadow-color)'
								}}
							>Logout</button>
						</div>
					</div>

					<div style={{ display: 'flex', gap: 30, flex: 1, minHeight: 0, marginBottom: 20 }}>
						
						{/* Left: Interactive Diagnosis Form */}
						<div className="custom-scroll no-print stagger-in" style={{ 
							flex: '0 0 460px', 
							background: 'var(--bg-secondary)', 
							padding: '45px 40px', 
							borderRadius: 45, 
							boxShadow: '0 40px 100px var(--shadow-color)', 
							border: '1px solid var(--border-color)', 
							overflowY: 'auto',
							display: 'flex',
							flexDirection: 'column',
							backdropFilter: 'blur(30px) saturate(150%)',
							position: 'relative',
							zIndex: 2,
							transition: 'background 0.3s ease'
						}}>
							<div style={{ marginBottom: 25, textAlign: 'left' }}>
								<h3 style={{ color: '#10b981', margin: '0 0 8px 0', fontSize: 28, fontWeight: 900, letterSpacing: '-1.2px', textShadow: '0 0 15px rgba(16, 185, 129, 0.3)' }}>Quick Diagnosis</h3>
								<p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14, fontWeight: 500, lineHeight: 1.4 }}>Fill in the details below to receive expert AI-powered solutions.</p>
							</div>

							<form onSubmit={handleSubmit} style={{ 
								display: 'flex', 
								flexDirection: 'column', 
								gap: 20,
								textAlign: 'left'
							}}>
								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
									<label style={{ 
										fontSize: 11, 
										fontWeight: 900, 
										color: '#10b981', 
										textTransform: 'uppercase',
										letterSpacing: '1.5px',
										marginLeft: 4
									}}>Target Crop</label>
									<div style={{ position: 'relative' }}>
										<select value={crop} onChange={e => setCrop(e.target.value)} required style={{ 
											width: '100%', 
											padding: '14px 20px', 
											borderRadius: 16, 
											border: '1px solid var(--border-color)', 
											background: 'var(--input-bg)', 
											fontSize: 14, 
											fontWeight: 700,
											color: 'var(--text-primary)',
											appearance: 'none',
											cursor: 'pointer',
											transition: 'all 0.3s',
											backdropFilter: 'blur(10px)'
										}}
										onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'var(--bg-primary)'; }}
										onBlur={e => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.background = 'var(--input-bg)'; }}
										>
											<option value="" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>Select your crop</option>
											{crops.map(c => <option key={c} value={c} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{c}</option>)}
										</select>
										<span style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#10b981', fontSize: 12 }}>▼</span>
									</div>
								</div>

								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
									<label style={{ 
										fontSize: 11, 
										fontWeight: 900, 
										color: '#10b981', 
										textTransform: 'uppercase',
										letterSpacing: '1.5px',
										marginLeft: 4
									}}>Primary Issue</label>
									<div style={{ position: 'relative' }}>
										<select value={problemType} onChange={e => setProblemType(e.target.value)} required style={{ 
											width: '100%', 
											padding: '14px 20px', 
											borderRadius: 16, 
											border: '1px solid var(--border-color)', 
											background: 'var(--input-bg)', 
											fontSize: 14, 
											fontWeight: 700,
											color: 'var(--text-primary)',
											appearance: 'none',
											cursor: 'pointer',
											transition: 'all 0.3s',
											backdropFilter: 'blur(10px)'
										}}
										onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'var(--bg-primary)'; }}
										onBlur={e => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.background = 'var(--input-bg)'; }}
										>
											<option value="" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>What's the problem?</option>
											{problems.map(p => <option key={p} value={p} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{p}</option>)}
										</select>
										<span style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#10b981', fontSize: 12 }}>▼</span>
									</div>
								</div>

								<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
									<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
										<label style={{ 
											fontSize: 11, 
											fontWeight: 900, 
											color: '#10b981', 
											textTransform: 'uppercase',
											letterSpacing: '1.5px',
											marginLeft: 4
										}}>Input Language</label>
										<div style={{ position: 'relative' }}>
											<select value={selectedLanguage} onChange={e => setSelectedLanguage(e.target.value)} required style={{ 
												width: '100%', 
												padding: '14px 20px', 
												borderRadius: 16, 
												border: '1px solid var(--border-color)', 
												background: 'var(--input-bg)', 
												fontSize: 14, 
												fontWeight: 700,
												color: 'var(--text-primary)',
												appearance: 'none',
												cursor: 'pointer',
												transition: 'all 0.3s',
												backdropFilter: 'blur(10px)'
											}}
											onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'var(--bg-primary)'; }}
											onBlur={e => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.background = 'var(--input-bg)'; }}
											>
												{languages.map(l => <option key={l} value={l} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{l}</option>)}
											</select>
											<span style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#10b981', fontSize: 12 }}>▼</span>
										</div>
									</div>

									<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
										<label style={{ 
											fontSize: 11, 
											fontWeight: 900, 
											color: '#10b981', 
											textTransform: 'uppercase',
											letterSpacing: '1.5px',
											marginLeft: 4
										}}>Response Language</label>
										<div style={{ position: 'relative' }}>
											<select value={selectedLanguage} onChange={e => setSelectedLanguage(e.target.value)} required style={{ 
												width: '100%', 
												padding: '14px 20px', 
												borderRadius: 16, 
												border: '1px solid var(--border-color)', 
												background: 'var(--input-bg)', 
												fontSize: 14, 
												fontWeight: 700,
												color: 'var(--text-primary)',
												appearance: 'none',
												cursor: 'pointer',
												transition: 'all 0.3s',
												backdropFilter: 'blur(10px)'
											}}
											onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'var(--bg-primary)'; }}
											onBlur={e => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.background = 'var(--input-bg)'; }}
											>
												{languages.map(l => <option key={l} value={l} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{l}</option>)}
											</select>
											<span style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#10b981', fontSize: 12 }}>▼</span>
										</div>
									</div>
								</div>

								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
									<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingRight: 10 }}>
										<label style={{ 
											fontSize: 11, 
											fontWeight: 900, 
											color: '#10b981', 
											textTransform: 'uppercase',
											letterSpacing: '1.5px',
											marginLeft: 4
										}}>Detailed Observation</label>
										<button 
											type="button"
											onClick={startListening}
											style={{
												background: isListening ? '#ef4444' : '#10b981',
												border: 'none',
												borderRadius: '12px',
												width: 40,
												height: 40,
												display: 'flex',
												alignItems: 'center',
												justifyContent: 'center',
												cursor: 'pointer',
												color: 'var(--text-primary)',
												transition: 'all 0.3s',
												boxShadow: isListening ? '0 0 20px #ef4444' : '0 0 15px rgba(16, 185, 129, 0.3)',
												animation: isListening ? 'pulse-mic 1.5s infinite' : 'none'
											}}
											title={isListening ? "Stop listening" : "Start voice input"}
										>
											{isListening ? (
												<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
													<rect x="6" y="6" width="12" height="12" rx="2" />
												</svg>
											) : (
												<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
													<path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
													<path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
												</svg>
											)}
										</button>
									</div>
									<textarea 
										placeholder="Describe symptoms (e.g., spots on leaves, wilting)..." 
										value={description} 
										onChange={e => setDescription(e.target.value)} 
										required 
										style={{ 
											width: '100%', 
											borderRadius: 18, 
											border: '1px solid var(--border-color)', 
											background: 'var(--input-bg)', 
											fontSize: 14, 
											fontWeight: 600,
											color: 'var(--text-primary)',
											minHeight: 100, 
											padding: '14px 20px',
											resize: 'none',
											transition: 'all 0.3s',
											backdropFilter: 'blur(10px)'
										}}
										onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'var(--bg-primary)'; }}
										onBlur={e => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.background = 'var(--input-bg)'; }}
									/>
								</div>

								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
									<label style={{ 
										fontSize: 13, 
										fontWeight: 900, 
										color: '#10b981', 
										textTransform: 'uppercase',
										letterSpacing: '1.5px',
										marginLeft: 4
									}}>Upload Reference</label>
									<label style={{ 
										display: 'flex', 
										flexDirection: 'column',
										alignItems: 'center', 
										justifyContent: 'center',
										gap: 12, 
										padding: previewUrl ? '10px' : '30px', 
										borderRadius: 20, 
										border: '2px dashed var(--border-color)', 
										background: 'var(--input-bg)', 
										cursor: 'pointer',
										transition: 'all 0.3s',
										textAlign: 'center',
										minHeight: previewUrl ? '160px' : 'auto',
										overflow: 'hidden',
										position: 'relative',
										backdropFilter: 'blur(10px)'
									}}
									onMouseOver={e => { e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.background = 'rgba(16, 185, 129, 0.05)'; }}
									onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.background = 'var(--input-bg)'; }}
									>
										{previewUrl ? (
											<div style={{ position: 'relative', width: '100%', height: '100%' }}>
												<img src={previewUrl} alt="Preview" style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: 12 }} />
												<div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(16, 185, 129, 0.8)', color: '#fff', padding: '6px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, backdropFilter: 'blur(5px)' }}>Change Photo</div>
											</div>
										) : (
											<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
												<span style={{ fontSize: 32 }}>📸</span>
												<div>
													<span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>
														{image ? image.name : 'Take or upload a photo'}
													</span>
													<span style={{ display: 'block', fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>High quality images help AI accuracy</span>
												</div>
											</div>
										)}
										<input type="file" onChange={handleImageChange} accept="image/*,.pdf" style={{ display: 'none' }} />
									</label>
								</div>

								<button type="submit" disabled={loading} style={{ 
									height: 64, 
									fontSize: 18, 
									fontWeight: 900, 
									background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
									color: '#fff',
									border: 'none',
									borderRadius: 20, 
									cursor: 'pointer',
									boxShadow: '0 15px 35px rgba(16, 185, 129, 0.4)',
									transition: 'all 0.4s',
									marginTop: 10,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									gap: 12
								}}
								onMouseOver={e => { if (!loading) e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 45px rgba(16, 185, 129, 0.5)'; }}
								onMouseOut={e => { if (!loading) e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.4)'; }}
								>
									{loading ? <Loader /> : (
										<>
											<span>✨</span>
											<span>Analyze & Solve</span>
										</>
									)}
								</button>
							</form>
							{error && <ErrorMessage>{error}</ErrorMessage>}
						</div>

						{/* Right: Premium AI Insight Board */}
						<div className="custom-scroll stagger-in" style={{ 
							flex: 1, 
							background: 'var(--card-bg)', 
							backdropFilter: 'blur(50px) saturate(200%)',
							borderRadius: 45, 
							boxShadow: '0 50px 120px var(--shadow-color)', 
							border: '1px solid var(--border-color)', 
							overflowY: 'auto',
							display: 'flex',
							flexDirection: 'column',
							position: 'relative',
							animationDelay: '0.1s'
						}}>
							{response ? (
								<div style={{ padding: '40px', animation: 'fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}>
									<div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 35 }}>
										<div>
											<div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
												<span style={{ padding: '8px 16px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', border: '1px solid rgba(16, 185, 129, 0.4)', boxShadow: '0 0 15px rgba(16, 185, 129, 0.2)' }}>High Precision</span>
												<span style={{ padding: '8px 16px', background: 'var(--input-bg)', color: 'var(--text-secondary)', borderRadius: 12, fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px' }}>Agro-AI 4.0</span>
											</div>
											<h3 style={{ color: 'var(--text-primary)', margin: 0, fontSize: 28, fontWeight: 900, letterSpacing: '-1.2px', textShadow: theme === 'dark' ? '0 0 30px rgba(16, 185, 129, 0.4)' : 'none' }}>
												{reportMetadata.type === 'Crop Suggestion & Cost' ? 'Smart Recommendation' : 'Diagnosis Report'}
											</h3>
										</div>
										<div style={{ display: 'flex', gap: 15, alignItems: 'center' }}>
											<button 
												onClick={handlePrint}
												className="no-print"
												style={{
													background: 'var(--input-bg)',
													border: '1px solid var(--border-color)',
													borderRadius: 16,
													padding: '10px 22px',
													fontSize: 13,
													fontWeight: 900,
													color: 'var(--text-primary)',
													cursor: 'pointer',
													display: 'flex',
													alignItems: 'center',
													gap: 10,
													backdropFilter: 'blur(15px)',
													transition: 'all 0.3s'
												}}
												onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = 'var(--bg-primary)'; e.currentTarget.style.borderColor = '#10b981'; }}
												onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'var(--input-bg)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
											>
												📥 Export PDF
											</button>
											<div style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', width: 54, height: 54, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(16, 185, 129, 0.4)', border: '1px solid var(--border-color)' }}>
												<svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
													<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
													<circle cx="12" cy="12" r="3" stroke="white" strokeWidth="1.5"/>
												</svg>
											</div>
										</div>
									</div>
									
									<div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
										{response.split('\n').filter(l => l.trim()).map((line, i) => {
											const isHeader = line.startsWith('###') || line.startsWith('**');
											const cleanLine = line.replace(/###\s*|\*\*/g, '').trim();
											return (
												<div key={i} style={{ 
													padding: isHeader ? '0' : '20px 25px',
													background: isHeader ? 'transparent' : 'var(--input-bg)',
													borderRadius: 20,
													border: isHeader ? 'none' : '1px solid var(--border-color)',
													boxShadow: isHeader ? 'none' : '0 15px 30px rgba(0,0,0,0.05)',
													marginTop: isHeader && i !== 0 ? 25 : 0,
													backdropFilter: isHeader ? 'none' : 'blur(20px)',
													color: 'var(--text-primary)',
													position: 'relative',
													overflow: 'hidden'
												}}>
													{!isHeader && <div style={{ position: 'absolute', top: 0, left: 0, width: 3, height: '100%', background: '#10b981' }}></div>}
													<p style={{ 
														margin: 0,
														fontWeight: isHeader ? 900 : 500,
														color: isHeader ? '#10b981' : 'var(--text-primary)',
														fontSize: isHeader ? '20px' : '15px',
														lineHeight: 1.5,
														letterSpacing: isHeader ? '-0.5px' : 'normal',
														textShadow: isHeader ? '0 0 15px rgba(16, 185, 129, 0.1)' : 'none'
													}}>
														{isHeader ? '⚡ ' + cleanLine : line}
													</p>
												</div>
											);
										})}
									</div>
									
									<div style={{ 
										marginTop: 40, 
										padding: '30px', 
										background: 'var(--card-bg)', 
										borderRadius: 24, 
										color: 'var(--text-primary)',
										display: 'flex',
										alignItems: 'center',
										gap: 22,
										boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
										backdropFilter: 'blur(20px)',
										border: '1px solid var(--border-color)'
									}}>
										<div style={{ fontSize: 44, filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.5))' }}>💡</div>
										<div>
											<h4 style={{ margin: '0 0 6px 0', fontSize: 18, fontWeight: 900, color: '#10b981', letterSpacing: '1px', textTransform: 'uppercase' }}>Agronomist Tip</h4>
											<p style={{ margin: 0, fontSize: 15, opacity: 0.9, lineHeight: 1.5, fontWeight: 500 }}>
												Consistency is key. Monitor your field every 48 hours after applying these solutions to ensure optimal recovery.
											</p>
										</div>
									</div>
								</div>
							) : (
								<div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 60, opacity: 0.6 }}>
									<div style={{ fontSize: 100, marginBottom: 30, animation: 'float 6s ease-in-out infinite', filter: 'drop-shadow(0 0 30px rgba(16, 185, 129, 0.4))' }}>🌱</div>
									<h3 style={{ fontSize: 32, fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 12px 0', letterSpacing: '-1px' }}>Ready for Analysis</h3>
									<p style={{ fontSize: 18, color: 'var(--text-secondary)', maxWidth: 400, fontWeight: 500, lineHeight: 1.6 }}>Submit your crop details to receive a detailed AI-powered diagnostic report.</p>
								</div>
							)}
						</div>
					</div>
				</div>
			)}
			</>
			</div>

			<div>
				<style>{`
					.custom-scroll::-webkit-scrollbar { width: 6px; }
					.custom-scroll::-webkit-scrollbar-track { background: transparent; }
					.custom-scroll::-webkit-scrollbar-thumb { background: var(--border-color); border-radius: 10px; }
					.custom-scroll::-webkit-scrollbar-thumb:hover { background: #10b981; }

					@keyframes fadeInScale {
						from { opacity: 0; transform: scale(0.98) translateY(10px); }
						to { opacity: 1; transform: scale(1) translateY(0); }
					}
					@keyframes float {
						0%, 100% { transform: translateY(0); }
						50% { transform: translateY(-10px); }
					}
					@keyframes pulse-dot {
						0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
						70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
						100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
					}
					@keyframes pulse-mic {
						0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
						70% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
						100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
					}
					select:focus, textarea:focus {
						border-color: #22c55e !important;
						background: rgba(255, 255, 255, 0.15) !important;
						outline: none;
						box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.2) !important;
						color: #fff !important;
					}
					@keyframes panelSlide {
						from { transform: translateX(100%); }
						to { transform: translateX(0); }
					}
					@keyframes bg-zoom {
						0% { transform: scale(1); }
						50% { transform: scale(1.1); }
						100% { transform: scale(1); }
					}
					.glass-card {
						background: rgba(255, 255, 255, 0.7) !important;
						backdrop-filter: blur(12px) !important;
						border: 1px solid rgba(255, 255, 255, 0.4) !important;
						box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07) !important;
					}
					.glass-card-primary {
						background: rgba(22, 163, 74, 0.8) !important;
						backdrop-filter: blur(12px) !important;
						border: 1px solid rgba(255, 255, 255, 0.2) !important;
						box-shadow: 0 8px 32px 0 rgba(22, 163, 74, 0.2) !important;
					}
					.stagger-in {
						animation: fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
					}
					@media print {
						.no-print, header, button, .input-group, form, .status-bar, .history-panel { display: none !important; }
						body, .custom-scroll { overflow: visible !important; height: auto !important; background: #fff !important; }
						.glass-card, div { border: none !important; box-shadow: none !important; backdrop-filter: none !important; background: transparent !important; }
						.diagnosis-report { padding: 0 !important; margin: 0 !important; width: 100% !important; }
					}
				`}</style>
			</div>

			{/* History Side Panel */}
			{showHistory && (
				<div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, left: 0, background: 'rgba(15, 23, 42, 0.2)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
					<div style={{ 
						width: 500, 
						background: '#fff', 
						height: '100%', 
						boxShadow: '-20px 0 50px rgba(0,0,0,0.1)', 
						display: 'flex', 
						flexDirection: 'column', 
						animation: 'panelSlide 0.5s cubic-bezier(0.16, 1, 0.3, 1)' 
					}}>
						<div style={{ padding: '40px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
							<div>
								<h3 style={{ margin: 0, color: '#0f172a', fontSize: 24, fontWeight: 900 }}>Consultation Logs</h3>
								<p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: 13, fontWeight: 600 }}>Review your past agricultural reports</p>
							</div>
							<button onClick={() => setShowHistory(false)} style={{ background: '#f1f5f9', border: 'none', width: 40, height: 40, borderRadius: '50%', fontSize: 20, cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
						</div>
						<div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '30px', display: 'flex', flexDirection: 'column', gap: 20 }}>
							{history.length === 0 ? (
								<div style={{ textAlign: 'center', marginTop: 100 }}>
									<div style={{ fontSize: 50, marginBottom: 20, opacity: 0.3 }}>📂</div>
									<p style={{ color: '#94a3b8', fontWeight: 600 }}>Your history is empty.</p>
								</div>
							) : (
								history.map((q, index) => (
									<div key={index} style={{ 
										padding: 24, 
										borderRadius: 24, 
										border: '1px solid #f1f5f9', 
										background: '#fff', 
										cursor: 'pointer', 
										transition: 'all 0.3s' 
									}} 
									onClick={() => { setResponse(q.aiResponse); setView('diagnosis'); setShowHistory(false); }}
									onMouseOver={e => { e.currentTarget.style.borderColor = '#22c55e'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.03)'; }}
									onMouseOut={e => { e.currentTarget.style.borderColor = '#f1f5f9'; e.currentTarget.style.boxShadow = 'none'; }}>
										<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 15 }}>
											<span style={{ padding: '6px 12px', background: '#f0fdf4', color: '#166534', borderRadius: 10, fontSize: 12, fontWeight: 800 }}>{q.crop}</span>
											<span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8' }}>{new Date(q.createdAt).toLocaleDateString()}</span>
										</div>
										<p style={{ margin: '0 0 10px 0', fontWeight: 800, color: '#1e293b', fontSize: 16 }}>{q.problemType}</p>
										<p style={{ margin: 0, fontSize: 14, color: '#64748b', fontWeight: 500, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{q.description}</p>
									</div>
								))
							)}
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default Dashboard;