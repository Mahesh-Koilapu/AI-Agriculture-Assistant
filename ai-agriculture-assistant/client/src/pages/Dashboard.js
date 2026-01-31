import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import WeatherView from '../components/WeatherView';
import MarketView from '../components/MarketView';

const crops = ["Rice", "Cotton", "Chilli", "Maize"];
const problems = ["Disease", "Pest", "Low yield", "Fertilizer guidance", "Crop Suggestion & Cost"];

const Dashboard = ({ token, setToken }) => {
	const [view, setView] = useState('home'); // 'home' or 'diagnosis'
	const [crop, setCrop] = useState('');
	const [problemType, setProblemType] = useState('');
	const [description, setDescription] = useState('');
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
		window.scrollTo(0, 0);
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
				background: primary ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'rgba(255, 255, 255, 0.12)',
				color: '#fff',
				padding: '45px 32px',
				borderRadius: 35,
				boxShadow: primary ? '0 25px 50px rgba(16, 185, 129, 0.4)' : '0 25px 60px rgba(0,0,0,0.3)',
				border: primary ? '1px solid rgba(255, 255, 255, 0.3)' : '1px solid rgba(255, 255, 255, 0.15)',
				cursor: 'pointer',
				transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
				backdropFilter: 'blur(30px)',
				position: 'relative',
				overflow: 'hidden'
			}}
			onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-15px) scale(1.03)'; e.currentTarget.style.background = primary ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'rgba(255, 255, 255, 0.18)'; }}
			onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.background = primary ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'rgba(255, 255, 255, 0.12)'; }}
		>
			<div style={{ fontSize: 48, marginBottom: 25, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' }}>{icon}</div>
			<h4 style={{ margin: '0 0 12px 0', fontSize: 24, fontWeight: 900, letterSpacing: '-0.5px', color: primary ? '#fff' : '#10b981' }}>{title}</h4>
			<p style={{ margin: 0, fontSize: 16, opacity: 0.9, lineHeight: 1.6, fontWeight: 500 }}>{desc}</p>
		</div>
	);

	const FeatureItem = ({ icon, text }) => (
		<div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
			<span style={{ fontSize: 20 }}>{icon}</span>
			<p style={{ margin: 0, fontSize: 15, color: '#64748b', fontWeight: 500 }}>{text}</p>
		</div>
	);

	return (
		<div style={{ 
			height: '100vh', 
			width: '100vw',
			background: '#f8fafc',
			backgroundImage: 'radial-gradient(at 0% 0%, rgba(74, 222, 128, 0.05) 0, transparent 50%), radial-gradient(at 50% 0%, rgba(34, 197, 94, 0.05) 0, transparent 50%), radial-gradient(at 100% 0%, rgba(21, 128, 61, 0.05) 0, transparent 50%)',
			display: 'flex', 
			flexDirection: 'column', 
			overflow: 'hidden',
			position: 'fixed',
			top: 0,
			left: 0
		}}>
			<Header />
			
			<div key={view} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
				{view === 'weather' ? (
					<WeatherView onBack={() => setView('home')} />
				) : view === 'market' ? (
					<MarketView onBack={() => setView('home')} />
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
							src="https://images.unsplash.com/photo-1560493676-04071c5f467b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
							alt="Smart Agriculture" 
							style={{ 
								width: '100%', 
								height: '100%', 
								objectFit: 'cover',
								filter: 'brightness(0.5)',
								animation: 'bg-zoom 40s linear infinite alternate',
								transformOrigin: 'center'
							}}
						/>
						{/* High-Tech Gradient Overlay */}
						<div style={{ 
							position: 'absolute', 
							top: 0, left: 0, right: 0, bottom: 0, 
							background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(15, 23, 42, 0.6) 100%)',
							zIndex: 1 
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
										onClick={() => alert('Community Forum feature coming soon!')}
									/>
								</div>
							</div>
						</div>

						<div className="stagger-in" style={{ animationDelay: '0.6s', maxWidth: 1400, width: '100%', margin: '0 auto', padding: '0 40px 60px' }}>
							<div className="glass-card" style={{ borderRadius: 48, padding: '60px 80px' }}>
								<div style={{ textAlign: 'center', marginBottom: 60 }}>
									<h3 style={{ fontSize: 40, fontWeight: 900, color: '#1e293b', marginBottom: 16, letterSpacing: '-1px' }}>Why Farmers Trust <span style={{ color: '#10b981' }}>AgroAI</span></h3>
									<p style={{ color: '#64748b', fontSize: 18, fontWeight: 500, maxWidth: 600, margin: '0 auto' }}>Combining deep agricultural expertise with state-of-the-art AI technology.</p>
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
							<div style={{ background: '#fff', padding: '12px 20px', borderRadius: 14, boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.03)', display: 'flex', alignItems: 'center', gap: 10 }}>
								<div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', animation: 'pulse-dot 2s infinite' }}></div>
								<span style={{ fontSize: 13, fontWeight: 700, color: '#475569' }}>AI Expert Online</span>
							</div>
						</div>
						
						<div style={{ display: 'flex', gap: 12 }}>
							<button 
								onClick={() => setShowHistory(!showHistory)} 
								style={{ 
									background: '#fff', 
									border: '1px solid #e2e8f0',
									borderRadius: 12, 
									padding: '10px 24px',
									fontSize: 14,
									fontWeight: 700,
									color: '#1e293b',
									cursor: 'pointer',
									display: 'flex',
									alignItems: 'center',
									gap: 8,
									transition: 'all 0.2s'
								}}
								onMouseOver={e => e.currentTarget.style.background = '#f1f5f9'}
								onMouseOut={e => e.currentTarget.style.background = '#fff'}
							>
								📊 {showHistory ? 'Hide History' : 'Activity History'}
							</button>
							<button 
								onClick={handleLogout} 
								style={{ 
									background: '#1e293b', 
									border: 'none',
									borderRadius: 12, 
									padding: '10px 24px',
									fontSize: 14,
									fontWeight: 700,
									color: '#fff',
									cursor: 'pointer',
									boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
								}}
							>Logout</button>
						</div>
					</div>

					<div style={{ display: 'flex', gap: 30, flex: 1, minHeight: 0, marginBottom: 20 }}>
						
						{/* Left: Interactive Diagnosis Form */}
						<div className="custom-scroll no-print stagger-in" style={{ 
							flex: '0 0 460px', 
							background: 'rgba(255, 255, 255, 0.1)', 
							padding: '45px 40px', 
							borderRadius: 45, 
							boxShadow: '0 30px 70px rgba(0,0,0,0.3)', 
							border: '1px solid rgba(255, 255, 255, 0.15)', 
							overflowY: 'auto',
							display: 'flex',
							flexDirection: 'column',
							backdropFilter: 'blur(30px)',
							position: 'relative',
							zIndex: 2
						}}>
							<div style={{ marginBottom: 40, textAlign: 'left' }}>
								<h3 style={{ color: '#10b981', margin: '0 0 12px 0', fontSize: 32, fontWeight: 900, letterSpacing: '-1.5px', textShadow: '0 0 15px rgba(16, 185, 129, 0.2)' }}>Quick Diagnosis</h3>
								<p style={{ margin: 0, color: '#fff', fontSize: 16, fontWeight: 500, lineHeight: 1.5, opacity: 0.8 }}>Fill in the details below to receive expert AI-powered solutions.</p>
							</div>

							<form onSubmit={handleSubmit} style={{ 
								display: 'flex', 
								flexDirection: 'column', 
								gap: 32,
								textAlign: 'left'
							}}>
								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
									<label style={{ 
										fontSize: 14, 
										fontWeight: 900, 
										color: '#10b981', 
										textTransform: 'uppercase',
										letterSpacing: '1px',
										marginLeft: 4
									}}>Target Crop</label>
									<div style={{ position: 'relative' }}>
										<select value={crop} onChange={e => setCrop(e.target.value)} required style={{ 
											width: '100%', 
											padding: '18px 24px', 
											borderRadius: 20, 
											border: '1px solid rgba(255,255,255,0.2)', 
											background: 'rgba(255,255,255,0.05)', 
											fontSize: 16, 
											fontWeight: 700,
											color: '#fff',
											appearance: 'none',
											cursor: 'pointer',
											transition: 'all 0.3s',
											backdropFilter: 'blur(10px)'
										}}
										onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'rgba(255,255,255,0.1)'; }}
										onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
										>
											<option value="" style={{ background: '#1e293b' }}>Select your crop</option>
											{crops.map(c => <option key={c} value={c} style={{ background: '#1e293b' }}>{c}</option>)}
										</select>
										<span style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#10b981', fontSize: 14 }}>▼</span>
									</div>
								</div>

								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
									<label style={{ 
										fontSize: 14, 
										fontWeight: 900, 
										color: '#10b981', 
										textTransform: 'uppercase',
										letterSpacing: '1px',
										marginLeft: 4
									}}>Primary Issue</label>
									<div style={{ position: 'relative' }}>
										<select value={problemType} onChange={e => setProblemType(e.target.value)} required style={{ 
											width: '100%', 
											padding: '18px 24px', 
											borderRadius: 20, 
											border: '1px solid rgba(255,255,255,0.2)', 
											background: 'rgba(255,255,255,0.05)', 
											fontSize: 16, 
											fontWeight: 700,
											color: '#fff',
											appearance: 'none',
											cursor: 'pointer',
											transition: 'all 0.3s',
											backdropFilter: 'blur(10px)'
										}}
										onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'rgba(255,255,255,0.1)'; }}
										onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
										>
											<option value="" style={{ background: '#1e293b' }}>What's the problem?</option>
											{problems.map(p => <option key={p} value={p} style={{ background: '#1e293b' }}>{p}</option>)}
										</select>
										<span style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#10b981', fontSize: 14 }}>▼</span>
									</div>
								</div>

								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
									<label style={{ 
										fontSize: 14, 
										fontWeight: 900, 
										color: '#10b981', 
										textTransform: 'uppercase',
										letterSpacing: '1px',
										marginLeft: 4
									}}>Detailed Observation</label>
									<textarea 
										placeholder="Describe symptoms (e.g., spots on leaves, wilting)..." 
										value={description} 
										onChange={e => setDescription(e.target.value)} 
										required 
										style={{ 
											width: '100%', 
											padding: '20px 24px', 
											borderRadius: 25, 
											border: '1px solid rgba(255,255,255,0.2)', 
											background: 'rgba(255,255,255,0.05)', 
											fontSize: 16, 
											fontWeight: 600,
											color: '#fff',
											minHeight: 140, 
											resize: 'none',
											transition: 'all 0.3s',
											backdropFilter: 'blur(10px)'
										}}
										onFocus={e => { e.target.style.borderColor = '#10b981'; e.target.style.background = 'rgba(255,255,255,0.1)'; }}
										onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
									/>
								</div>

								<div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
									<label style={{ 
										fontSize: 14, 
										fontWeight: 900, 
										color: '#1e293b', 
										textTransform: 'uppercase',
										letterSpacing: '1px',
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
										border: '2px dashed #cbd5e1', 
										background: '#f8fafc', 
										cursor: 'pointer',
										transition: 'all 0.3s',
										textAlign: 'center',
										minHeight: previewUrl ? '160px' : 'auto',
										overflow: 'hidden',
										position: 'relative'
									}}
									onMouseOver={e => { e.currentTarget.style.borderColor = '#10b981'; e.currentTarget.style.background = '#f0fdf4'; }}
									onMouseOut={e => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.background = '#f8fafc'; }}
									>
										{previewUrl ? (
											<div style={{ position: 'relative', width: '100%', height: '100%' }}>
												<img src={previewUrl} alt="Preview" style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: 12 }} />
												<div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, backdropFilter: 'blur(5px)' }}>Change Photo</div>
											</div>
										) : (
											<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
												<span style={{ fontSize: 32 }}>📸</span>
												<div>
													<span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: '#1e293b' }}>
														{image ? image.name : 'Take or upload a photo'}
													</span>
													<span style={{ display: 'block', fontSize: 13, color: '#64748b', marginTop: 4 }}>High quality images help AI accuracy</span>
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
							background: 'rgba(15, 23, 42, 0.4)', 
							backdropFilter: 'blur(40px) saturate(180%)',
							borderRadius: 45, 
							boxShadow: '0 40px 100px rgba(0,0,0,0.4)', 
							border: '1px solid rgba(255, 255, 255, 0.1)', 
							overflowY: 'auto',
							display: 'flex',
							flexDirection: 'column',
							position: 'relative',
							animationDelay: '0.1s'
						}}>
							{response ? (
								<div style={{ padding: '60px', animation: 'fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}>
									<div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 50 }}>
										<div>
											<div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
												<span style={{ padding: '8px 16px', background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', borderRadius: 12, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>High Precision</span>
												<span style={{ padding: '8px 16px', background: 'rgba(255, 255, 255, 0.05)', color: 'rgba(255,255,255,0.7)', borderRadius: 12, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }}>Agro-AI 4.0</span>
											</div>
											<h3 style={{ color: '#fff', margin: 0, fontSize: 36, fontWeight: 900, letterSpacing: '-1.5px', textShadow: '0 0 20px rgba(16, 185, 129, 0.3)' }}>
												{reportMetadata.type === 'Crop Suggestion & Cost' ? 'Crop Recommendation' : 'Diagnosis Report'}
											</h3>
										</div>
										<div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
											<button 
												onClick={handlePrint}
												className="no-print"
												style={{
													background: 'rgba(255, 255, 255, 0.1)',
													border: '1px solid rgba(255, 255, 255, 0.2)',
													borderRadius: 18,
													padding: '12px 28px',
													fontSize: 15,
													fontWeight: 900,
													color: '#fff',
													cursor: 'pointer',
													display: 'flex',
													alignItems: 'center',
													gap: 12,
													backdropFilter: 'blur(10px)',
													transition: 'all 0.3s'
												}}
												onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'; }}
												onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'; }}
											>
												📥 Save PDF
											</button>
											<div style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', width: 72, height: 72, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(16, 185, 129, 0.4)', animation: 'pulse-soft 2s infinite' }}>
												<img src="https://cdn-icons-png.flaticon.com/512/3063/3063822.png" alt="AI" style={{ width: 40, height: 40, filter: 'brightness(0) invert(1)' }} />
											</div>
										</div>
									</div>
									
									<div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
										{response.split('\n').filter(l => l.trim()).map((line, i) => {
											const isHeader = line.startsWith('**');
											return (
												<div key={i} style={{ 
													padding: isHeader ? '0' : '32px',
													background: isHeader ? 'transparent' : 'rgba(255, 255, 255, 0.03)',
													borderRadius: 28,
													border: isHeader ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
													boxShadow: isHeader ? 'none' : '0 20px 40px rgba(0,0,0,0.1)',
													marginTop: isHeader && i !== 0 ? 30 : 0,
													backdropFilter: isHeader ? 'none' : 'blur(15px)',
													color: '#fff'
												}}>
													<p style={{ 
														margin: 0,
														fontWeight: isHeader ? 900 : 500,
														color: isHeader ? '#10b981' : 'rgba(255, 255, 255, 0.9)',
														fontSize: isHeader ? '24px' : '18px',
														lineHeight: 1.8,
														letterSpacing: isHeader ? '-0.5px' : 'normal'
													}}>
														{isHeader ? '✔ ' + line.replace(/\*\*/g, '') : line}
													</p>
												</div>
											);
										})}
									</div>
									
									<div style={{ 
										marginTop: 60, 
										padding: '40px', 
										background: 'rgba(15, 23, 42, 0.9)', 
										borderRadius: 32, 
										color: '#fff',
										display: 'flex',
										alignItems: 'center',
										gap: 28,
										boxShadow: '0 30px 60px rgba(15, 23, 42, 0.4)',
										backdropFilter: 'blur(20px)',
										border: '1px solid rgba(255, 255, 255, 0.1)'
									}}>
										<div style={{ fontSize: 54, filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.5))' }}>💡</div>
										<div>
											<h4 style={{ margin: '0 0 8px 0', fontSize: 22, fontWeight: 900, color: '#10b981', letterSpacing: '1px', textTransform: 'uppercase' }}>Agronomist Tip</h4>
											<p style={{ margin: 0, fontSize: 18, opacity: 0.9, lineHeight: 1.6, fontWeight: 500 }}>
												Consistency is key. Monitor your field every 48 hours after applying these solutions to ensure optimal recovery.
											</p>
										</div>
									</div>
								</div>
							) : (
								<div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 60, opacity: 0.6 }}>
									<div style={{ fontSize: 100, marginBottom: 30, animation: 'float 6s ease-in-out infinite' }}>🌱</div>
									<h3 style={{ fontSize: 28, fontWeight: 900, color: '#1e293b', margin: '0 0 12px 0' }}>Ready for Analysis</h3>
									<p style={{ fontSize: 18, color: '#64748b', maxWidth: 350, fontWeight: 500, lineHeight: 1.6 }}>Submit your crop details to receive a detailed AI-powered diagnostic report.</p>
								</div>
							)}
						</div>
					</div>
				</div>
			)}
			</div>

			<style>{`
				.custom-scroll::-webkit-scrollbar { width: 6px; }
				.custom-scroll::-webkit-scrollbar-track { background: transparent; }
				.custom-scroll::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
				.custom-scroll::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
				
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
				select:focus, textarea:focus {
					border-color: #22c55e !important;
					background: #fff !important;
					outline: none;
					box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.1) !important;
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