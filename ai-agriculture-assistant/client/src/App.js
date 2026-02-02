import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  return (
    <GoogleOAuthProvider clientId="531043812916-1d4tc023adol1rtd9udks1r3s6gbmv1q.apps.googleusercontent.com">
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={token ? <Navigate to="/dashboard" /> : <Login setToken={setToken} />} />
            <Route path="/register" element={token ? <Navigate to="/dashboard" /> : <Register setToken={setToken} />} />
            <Route path="/dashboard" element={token ? <Dashboard token={token} setToken={setToken} /> : <Navigate to="/login" />} />
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
