import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const Login = ({ setToken }) => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();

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
		<>
			<Header />
			<div style={{ maxWidth: 400, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
				<h2 style={{ textAlign: 'center', color: '#1565c0', marginBottom: 24 }}>Farmer Login</h2>
				<form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
					<input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
					<input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
					<Button type="submit" disabled={loading} style={{ background: '#1565c0' }}>{loading ? <Loader /> : 'Login'}</Button>
				</form>
				{error && <ErrorMessage>{error}</ErrorMessage>}
				<p style={{ textAlign: 'center', marginTop: 18 }}>
					Don't have an account? <a href="/register" style={{ color: '#1565c0', textDecoration: 'underline' }}>Register</a>
				</p>
			</div>
			<Footer />
		</>
	);
};

export default Login;