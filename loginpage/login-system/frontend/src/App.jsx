// src/App.jsx
import React, { useState } from 'react';
import axios from 'axios';
import './LoginPage.css'; // Your existing CSS file

// The backend URL is the same
const API_URL = 'http://localhost:5000/api';

function App() {
    // State to toggle between Login, Signup, and Forgot Password views
    const [currentView, setCurrentView] = useState('login'); // 'login', 'signup', 'forgot-password', 'verify-otp', 'reset-password'

    // Form state
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState(''); // For signup form
    const [otp, setOtp] = useState(''); // For OTP verification
    const [newPassword, setNewPassword] = useState(''); // For password reset
    const [confirmNewPassword, setConfirmNewPassword] = useState(''); // For password reset

    // Messaging state
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // --- Signup Handler ---
    const handleSignup = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setIsLoading(true);

        if (password !== confirmPassword) {
            setIsError(true);
            setMessage('Passwords do not match.');
            setIsLoading(false);
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/signup`, { email, password });
            setIsError(false);
            setMessage(response.data.message + ' You can now log in.');
            // Switch to login view on successful signup
            setCurrentView('login');
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Signup failed.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- Login Handler ---
    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setIsLoading(true);
        try {
            const response = await axios.post(`${API_URL}/login`, { email, password });
            setIsError(false);
            setMessage(response.data.message);
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Login failed.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- Forgot Password Handler ---
    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setIsLoading(true);
        try {
            const response = await axios.post(`${API_URL}/forgot-password`, { email });
            setIsError(false);
            setMessage(response.data.message);
            setCurrentView('verify-otp');
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Failed to send OTP.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- Verify OTP Handler ---
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setIsLoading(true);
        try {
            const response = await axios.post(`${API_URL}/verify-otp`, { email, otp });
            setIsError(false);
            setMessage(response.data.message);
            setCurrentView('reset-password');
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Invalid OTP.');
        } finally {
            setIsLoading(false);
        }
    };

    // --- Reset Password Handler ---
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        setIsLoading(true);

        if (newPassword !== confirmNewPassword) {
            setIsError(true);
            setMessage('Passwords do not match.');
            setIsLoading(false);
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/reset-password`, { email, newPassword });
            setIsError(false);
            setMessage(response.data.message);
            setCurrentView('login');
            // Clear form
            setEmail('');
            setPassword('');
            setNewPassword('');
            setConfirmNewPassword('');
            setOtp('');
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Failed to reset password.');
        } finally {
            setIsLoading(false);
        }
    };

    // Get the appropriate form handler based on current view
    const getFormHandler = () => {
        switch (currentView) {
            case 'login':
                return handleLogin;
            case 'signup':
                return handleSignup;
            case 'forgot-password':
                return handleForgotPassword;
            case 'verify-otp':
                return handleVerifyOtp;
            case 'reset-password':
                return handleResetPassword;
            default:
                return handleLogin;
        }
    };

    return (
        <div className="login-page-container">
            {/* The info panel on the left */}
            <div className="info-panel">
                <div className="info-content">
                    <h1>
                        {currentView === 'login' && 'Welcome Back!'}
                        {currentView === 'signup' && 'Join Us!'}
                        {currentView === 'forgot-password' && 'Forgot Password?'}
                        {currentView === 'verify-otp' && 'Verify OTP'}
                        {currentView === 'reset-password' && 'Reset Password'}
                    </h1>
                    <p>
                        {currentView === 'login' && 'Sign in to access your dashboard.'}
                        {currentView === 'signup' && 'Create an account to get started.'}
                        {currentView === 'forgot-password' && 'Enter your email address to receive an OTP.'}
                        {currentView === 'verify-otp' && 'Enter the OTP sent to your email address.'}
                        {currentView === 'reset-password' && 'Enter your new password.'}
                    </p>
                </div>
            </div>

            {/* The form panel on the right */}
            <div className="form-panel">
                <div className="form-container">
                    <h2>
                        {currentView === 'login' && 'Login'}
                        {currentView === 'signup' && 'Create Account'}
                        {currentView === 'forgot-password' && 'Forgot Password'}
                        {currentView === 'verify-otp' && 'Verify OTP'}
                        {currentView === 'reset-password' && 'Reset Password'}
                    </h2>

                    {message && (
                        <div className={`message ${isError ? 'error' : 'success'}`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={getFormHandler()}>
                        {/* Email field - shown in all views except verify-otp */}
                        {(currentView === 'login' || currentView === 'signup' || currentView === 'forgot-password' || currentView === 'reset-password') && (
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                />
                            </div>
                        )}


                        {/* OTP field - shown only in verify-otp */}
                        {currentView === 'verify-otp' && (
                            <div className="form-group">
                                <label htmlFor="otp">OTP Code</label>
                                <input
                                    id="otp"
                                    type="text"
                                    required
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="Enter 6-digit OTP"
                                    maxLength="6"
                                    className="otp-input"
                                />
                            </div>
                        )}

                        {/* Password field - shown in login, signup, and reset-password */}
                        {(currentView === 'login' || currentView === 'signup' || currentView === 'reset-password') && (
                            <div className="form-group">
                                <label htmlFor="password">
                                    {currentView === 'reset-password' ? 'New Password' : 'Password'}
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    value={currentView === 'reset-password' ? newPassword : password}
                                    onChange={(e) => currentView === 'reset-password' ? setNewPassword(e.target.value) : setPassword(e.target.value)}
                                    placeholder="••••••••"
                                />
                            </div>
                        )}

                        {/* Confirm Password field - shown in signup and reset-password */}
                        {(currentView === 'signup' || currentView === 'reset-password') && (
                            <div className="form-group">
                                <label htmlFor="confirmPassword">
                                    {currentView === 'reset-password' ? 'Confirm New Password' : 'Confirm Password'}
                                </label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    required
                                    value={currentView === 'reset-password' ? confirmNewPassword : confirmPassword}
                                    onChange={(e) => currentView === 'reset-password' ? setConfirmNewPassword(e.target.value) : setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                />
                            </div>
                        )}

                        <button type="submit" className="submit-btn" disabled={isLoading}>
                            {isLoading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                    <span style={{ 
                                        width: '16px', 
                                        height: '16px', 
                                        border: '2px solid transparent', 
                                        borderTop: '2px solid white', 
                                        borderRadius: '50%', 
                                        animation: 'spin 1s linear infinite' 
                                    }}></span>
                                    Loading...
                                </span>
                            ) : (
                                <>
                                    {currentView === 'login' && 'Sign In'}
                                    {currentView === 'signup' && 'Sign Up'}
                                    {currentView === 'forgot-password' && 'Send OTP to Email'}
                                    {currentView === 'verify-otp' && 'Verify OTP'}
                                    {currentView === 'reset-password' && 'Reset Password'}
                                </>
                            )}
                        </button>
                    </form>

                    {/* --- Navigation buttons --- */}
                    <div className="forgot-password">
                        {currentView === 'login' && (
                            <>
                                <button onClick={() => setCurrentView('signup')}>
                                    Don't have an account? Sign Up
                                </button>
                                <button onClick={() => setCurrentView('forgot-password')} style={{ marginTop: '10px' }}>
                                    Forgot Password?
                                </button>
                            </>
                        )}
                        {currentView === 'signup' && (
                            <button onClick={() => setCurrentView('login')}>
                                Already have an account? Sign In
                            </button>
                        )}
                        {currentView === 'forgot-password' && (
                            <button onClick={() => setCurrentView('login')}>
                                Back to Login
                            </button>
                        )}
                        {currentView === 'verify-otp' && (
                            <button onClick={() => setCurrentView('forgot-password')}>
                                Back to Forgot Password
                            </button>
                        )}
                        {currentView === 'reset-password' && (
                            <button onClick={() => setCurrentView('login')}>
                                Back to Login
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;