// frontend/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Pages import karein (abhi hum yeh pages banaenge)
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotesDashboard from './pages/NotesDashboard';

// --- Protected Route Component ---
// Yeh check karega ke user login hai ya nahi
const isAuthenticated = () => {
    // Check karein ke localStorage mein token maujood hai ya nahi
    return localStorage.getItem('token') ? true : false;
};

const ProtectedRoute = ({ element: Element, ...rest }) => {
    return isAuthenticated() ? <Element {...rest} /> : <Navigate to="/login" replace />;
};
// ---------------------------------

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />

                    {/* Protected Route */}
                    {/* Home page / ko Dashboard bana diya */}
                    <Route 
                        path="/" 
                        element={<ProtectedRoute element={NotesDashboard} />} 
                    />
                </Routes>
            </div>
        </Router>
    );
}

export default App;