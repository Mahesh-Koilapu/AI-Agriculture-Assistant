import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Logo from '../components/Logo';

const Login = ({ setToken }) => {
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
		<div className="login-page-container">
			{/* Animated Background Elements */}
			<div className="login-bg-blob"></div>
			<div className="login-bg-blob secondary"></div>
			
			<div className="login-card glass-card-dark animate-up" style={{ 
				background: 'rgba(15, 23, 42, 0.7)', 
				backdropFilter: 'blur(30px)',
				border: '1px solid rgba(255, 255, 255, 0.1)',
				boxShadow: '0 50px 100px rgba(0,0,0,0.5)',
				padding: '60px 50px'
			}}>
				<div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px' }}>
					<Logo size={100} />
				</div>

				<form onSubmit={handleSubmit} className="login-form">
					<div className="input-group">
						<label style={{ color: '#10b981', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Farmer Identity</label>
						<input 
							type="email" 
							placeholder="mahesh@gmail.com" 
							value={email} 
							onChange={e => setEmail(e.target.value)} 
							required 
							style={{ 
								background: 'rgba(255, 255, 255, 0.05)', 
								border: '1px solid rgba(255, 255, 255, 0.1)',
								padding: '18px',
								borderRadius: '16px',
								fontSize: '16px'
							}}
						/>
					</div>
					<div className="input-group">
						<label style={{ color: '#10b981', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px', fontWeight: 900 }}>Access Code</label>
						<input 
							type="password" 
							placeholder="••••••••" 
							value={password} 
							onChange={e => setPassword(e.target.value)} 
							required 
							style={{ 
								background: 'rgba(255, 255, 255, 0.05)', 
								border: '1px solid rgba(255, 255, 255, 0.1)',
								padding: '18px',
								borderRadius: '16px',
								fontSize: '16px'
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
							background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
							fontSize: '18px',
							fontWeight: 900,
							letterSpacing: '1px'
						}}
					>
						{loading ? <Loader /> : 'AUTHENTICATE'}
					</Button>
				</form>

				<div style={{ display: 'flex', alignItems: 'center', margin: '30px 0', gap: '15px' }}>
					<div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
					<span style={{ color: 'rgba(255, 255, 255, 0.3)', fontSize: '12px', fontWeight: 800 }}>OR</span>
					<div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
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

				<div style={{ marginTop: '40px', color: 'rgba(255, 255, 255, 0.5)', fontSize: '14px', fontWeight: 600 }}>
					New farmer? <Link to="/register" style={{ color: '#10b981', textDecoration: 'none', fontWeight: 800 }}>Create Profile</Link>
				</div>
			</div>
		</div>
	);
};

export default Login;