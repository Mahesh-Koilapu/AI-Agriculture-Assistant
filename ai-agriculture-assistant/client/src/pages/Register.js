import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const Register = ({ setToken }) => {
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
		<>
			<Header />
			<div style={{ maxWidth: 400, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
				<h2 style={{ textAlign: 'center', color: '#2e7d32', marginBottom: 24 }}>Farmer Registration</h2>
				<form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
					<input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
					<input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
					<input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }} />
					<select value={language} onChange={e => setLanguage(e.target.value)} style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }}>
						<option value="English">English</option>
						<option value="Telugu">Telugu</option>
					</select>
					<Button type="submit" disabled={loading} style={{ background: '#2e7d32' }}>{loading ? <Loader /> : 'Register'}</Button>
				</form>
				{error && <ErrorMessage>{error}</ErrorMessage>}
				<p style={{ textAlign: 'center', marginTop: 18 }}>
					Already have an account? <a href="/login" style={{ color: '#2e7d32', textDecoration: 'underline' }}>Login</a>
				</p>
			</div>
			<Footer />
		</>
	);
};

export default Register;