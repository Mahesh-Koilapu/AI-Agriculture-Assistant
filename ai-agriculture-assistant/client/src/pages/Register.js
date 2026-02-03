import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Logo from '../components/Logo';

const languages = [
	"English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam", "Marathi", "Gujarati", 
	"Punjabi", "Bengali", "Odia", "Assamese", "Urdu", "Sanskrit", "Spanish", "French", 
	"German", "Italian", "Portuguese", "Russian", "Chinese", "Japanese", "Korean", 
	"Arabic", "Turkish", "Persian", "Dutch", "Polish", "Vietnamese", "Thai", 
	"Indonesian", "Malay", "Filipino", "Swahili", "Amharic", "Zulu", "Xhosa", 
	"Afrikaans", "Hebrew", "Greek"
];

const Register = ({ setToken, theme, toggleTheme }) => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [language, setLanguage] = useState('English');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			await axios.post('http://127.0.0.1:5000/api/auth/register', { name, email, password, language });
			alert('Registration successful! Please login.');
			navigate('/login');
		} catch (err) {
			console.error('Registration error details:', err);
			if (!err.response) {
				setError('Cannot connect to server. Please ensure the backend is running.');
			} else {
				setError(err.response.data?.message || `Registration failed (Status: ${err.response.status})`);
			}
		}
		setLoading(false);
	};

	return (
		<div className="login-page-container" style={{ background: 'var(--bg-primary)' }}>
			{/* Animated Background Elements */}
			<div className="login-bg-blob"></div>
			<div className="login-bg-blob secondary"></div>

			<div style={{ position: 'absolute', top: 30, right: 30, zIndex: 100 }}>
				<button 
					onClick={toggleTheme}
					style={{ 
						background: 'var(--glass-bg)', 
						border: '1px solid var(--glass-border)',
						borderRadius: 12, 
						padding: '10px 15px',
						fontSize: 18,
						cursor: 'pointer',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						transition: 'all 0.2s',
						boxShadow: '0 4px 12px var(--shadow-color)',
						color: 'var(--text-primary)',
						backdropFilter: 'blur(10px)'
					}}
					title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
				>
					{theme === 'light' ? '🌙' : '☀️'}
				</button>
			</div>
			
			<div className="login-card animate-up" style={{ 
				maxWidth: '650px',
				background: 'var(--glass-bg)', 
				backdropFilter: 'blur(30px)',
				border: '1px solid var(--glass-border)',
				boxShadow: '0 50px 100px var(--shadow-color)',
				padding: '60px 50px'
			}}>
				<div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
					<Logo size={80} />
				</div>

				<form onSubmit={handleSubmit} className="login-form">
					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
						<div className="input-group">
							<label style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Farmer Name</label>
							<input 
								type="text" 
								placeholder="Mahesh Koilapu" 
								value={name} 
								onChange={e => setName(e.target.value)} 
								required 
								style={{ 
									background: 'var(--input-bg)', 
									border: '1px solid var(--glass-border)',
									padding: '16px',
									borderRadius: '14px',
									fontSize: '15px',
									color: 'var(--input-text)'
								}}
							/>
						</div>
						<div className="input-group">
							<label style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Local Dialect</label>
							<select 
								value={language} 
								onChange={e => setLanguage(e.target.value)}
								style={{ 
									background: 'var(--input-bg)', 
									border: '1px solid var(--glass-border)',
									borderRadius: '14px',
									padding: '16px',
									color: 'var(--input-text)',
									fontSize: '15px',
									width: '100%',
									appearance: 'none'
								}}
							>
								{languages.map(lang => (
									<option key={lang} value={lang} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{lang}</option>
								))}
							</select>
						</div>
					</div>

					<div className="input-group">
						<label style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Communication Email</label>
						<input 
							type="email" 
							placeholder="mahesh@gmail.com" 
							value={email} 
							onChange={e => setEmail(e.target.value)} 
							required 
							style={{ 
								background: 'var(--input-bg)', 
								border: '1px solid var(--glass-border)',
								padding: '16px',
								borderRadius: '14px',
								fontSize: '15px',
								color: 'var(--input-text)'
							}}
						/>
					</div>
					
					<div className="input-group">
						<label style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Secure Key</label>
						<input 
							type="password" 
							placeholder="••••••••" 
							value={password} 
							onChange={e => setPassword(e.target.value)} 
							required 
							style={{ 
								background: 'var(--input-bg)', 
								border: '1px solid var(--glass-border)',
								padding: '16px',
								borderRadius: '14px',
								fontSize: '15px',
								color: 'var(--input-text)'
							}}
						/>
					</div>
					
					<Button 
						type="submit" 
						disabled={loading} 
						className="login-submit-btn"
						style={{ 
							height: '55px',
							borderRadius: '14px',
							marginTop: '15px',
							background: 'linear-gradient(135deg, var(--accent-color) 0%, var(--accent-hover) 100%)',
							fontSize: '16px',
							fontWeight: 900,
							letterSpacing: '1px'
						}}
					>
						{loading ? <Loader /> : 'INITIALIZE PROFILE'}
					</Button>
				</form>

				{error && <ErrorMessage className="mt-4">{error}</ErrorMessage>}

				<div style={{ marginTop: '30px', color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>
					Already initialized? <Link to="/login" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 800 }}>System Login</Link>
				</div>
			</div>
		</div>
	);
};

export default Register;