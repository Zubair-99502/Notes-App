// frontend/src/pages/LoginPage.js

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError('');

        try {
            const res = await api.post('/auth/login', formData);
            
            // Login successful hone par token ko localStorage mein save karo
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('username', res.data.username);
            
            alert('Login Successful! Redirecting to Dashboard.');
            navigate('/'); // Protected Route ('/') par redirect karo

        } catch (err) {
            const errorMessage = err.response?.data?.msg || 'Login failed. Check your email and password.';
            setError(errorMessage);
            console.error(err.response || err);
        }
    };

    return (
        <div className="auth-container">
            <h2>User Login</h2>
            <form onSubmit={onSubmit}>
                {/* Email Input */}
                <input
                    type="email"
                    placeholder="Email Address"
                    name="email"
                    value={email}
                    onChange={onChange}
                    required
                />
                {/* Password Input */}
                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={password}
                    onChange={onChange}
                    required
                />
                <button type="submit">Log In</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <p>
                Don't have an account? <Link to="/signup">Sign Up Here</Link>
            </p>
        </div>
    );
};

export default LoginPage;