import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Logo from '../components/Logo';

const Login = ({ setToken, theme, toggleTheme }) => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleGoogleSuccess = async (credentialResponse) => {
		setLoading(true);
		setError('');
		try {
			const res = await axios.post('http://127.0.0.1:5000/api/auth/google', { 
				tokenId: credentialResponse.credential 
			});
			setToken(res.data.token);
			localStorage.setItem('token', res.data.token);
			navigate('/dashboard');
		} catch (err) {
			console.error('Google Login error:', err);
			setError(err.response?.data?.message || 'Google authentication failed');
		}
		setLoading(false);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			const res = await axios.post('http://127.0.0.1:5000/api/auth/login', { email, password });
			setToken(res.data.token);
			localStorage.setItem('token', res.data.token);
			navigate('/dashboard');
		} catch (err) {
			console.error('Login error details:', err);
			if (!err.response) {
				setError('Cannot connect to server. Please ensure the backend is running.');
			} else {
				setError(err.response.data?.message || `Login failed (Status: ${err.response.status})`);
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
				background: 'var(--glass-bg)', 
				backdropFilter: 'blur(30px)',
				border: '1px solid var(--glass-border)',
				boxShadow: '0 50px 100px var(--shadow-color)',
				padding: '60px 50px'
			}}>
				<div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px' }}>
					<Logo size={100} />
				</div>

				<form onSubmit={handleSubmit} className="login-form">
					<div className="input-group">
						<label style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Farmer Identity</label>
						<input 
							type="email" 
							placeholder="mahesh@gmail.com" 
							value={email} 
							onChange={e => setEmail(e.target.value)} 
							required 
							style={{ 
								background: 'var(--input-bg)', 
								border: '1px solid var(--glass-border)',
								padding: '18px',
								borderRadius: '16px',
								fontSize: '16px',
								color: 'var(--input-text)'
							}}
						/>
					</div>
					<div className="input-group">
						<label style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Access Code</label>
						<input 
							type="password" 
							placeholder="••••••••" 
							value={password} 
							onChange={e => setPassword(e.target.value)} 
							required 
							style={{ 
								background: 'var(--input-bg)', 
								border: '1px solid var(--glass-border)',
								padding: '18px',
								borderRadius: '16px',
								fontSize: '16px',
								color: 'var(--input-text)'
							}}
						/>
					</div>
					
					<Button 
						type="submit" 
						disabled={loading} 
						className="login-submit-btn"
						style={{ 
							height: '60px',
							borderRadius: '16px',
							marginTop: '20px',
							background: 'linear-gradient(135deg, var(--accent-color) 0%, var(--accent-hover) 100%)',
							fontSize: '18px',
							fontWeight: 900,
							letterSpacing: '1px'
						}}
					>
						{loading ? <Loader /> : 'AUTHENTICATE'}
					</Button>
				</form>

				<div style={{ display: 'flex', alignItems: 'center', margin: '30px 0', gap: '15px' }}>
					<div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
					<span style={{ color: 'var(--muted-text)', fontSize: '12px', fontWeight: 800 }}>OR</span>
					<div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }}></div>
				</div>

				<div style={{ display: 'flex', justifyContent: 'center' }}>
					<GoogleLogin
						onSuccess={handleGoogleSuccess}
						onError={() => setError('Google Login Failed')}
						theme="filled_blue"
						shape="pill"
						size="large"
						text="signin_with"
						width="100%"
					/>
				</div>

				{error && <ErrorMessage className="mt-4">{error}</ErrorMessage>}

				<div style={{ marginTop: '40px', color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>
					New farmer? <Link to="/register" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 800 }}>Create Profile</Link>
				</div>
			</div>
		</div>
	);
};

export default Login;