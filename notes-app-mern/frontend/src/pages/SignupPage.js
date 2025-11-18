// frontend/src/pages/SignupPage.js

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api'; // Axios client import kia

const SignupPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { username, email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError(''); // Error reset karo

        try {
            const res = await api.post('/auth/signup', formData);
            
            // Success hone par token aur username store karo
            localStorage.setItem('token', res.data.token);
            // Agar aap username bhi store karna chahein
            localStorage.setItem('username', res.data.username); 

            alert('Signup Successful! Redirecting to Dashboard.');
            navigate('/'); // Dashboard ('/') par redirect karo

        } catch (err) {
            const errorMessage = err.response?.data?.msg || 'Signup failed. Please try again.';
            setError(errorMessage);
            console.error(err.response || err);
        }
    };

    return (
        <div className="auth-container">
            <h2>User Signup</h2>
            <form onSubmit={onSubmit}>
                {/* Username Input */}
                <input
                    type="text"
                    placeholder="Username"
                    name="username"
                    value={username}
                    onChange={onChange}
                    required
                />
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
                    minLength="6"
                />
                <button type="submit">Sign Up</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <p>
                Already have an account? <Link to="/login">Login Here</Link>
            </p>
        </div>
    );
};

export default SignupPage;