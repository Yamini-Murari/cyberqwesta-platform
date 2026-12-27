import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ForgotModal from '../components/ForgotModal';
import { toast } from 'react-toastify';

export default function Login() {
    const { login, playSound, currentUser } = useApp();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isForgotOpen, setIsForgotOpen] = useState(false);

    useEffect(() => {
        document.title = "CyberQwesta | Login";
        // Redirect if already logged in
        if (currentUser) {
            navigate('/dashboard');
        }
    }, [currentUser, navigate]);

    const handleLoginSubmit = async (event) => {
        event.preventDefault();
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            playSound('error');
            toast.error(err.message);
        }
    };


    return (
        <div className="login-page">
            <nav className="navbar navbar-dark border-bottom border-info px-4 d-none">
                {/* Hidden navbar for layout matching if required, but default has none */}
            </nav>

            <main className="container d-flex align-items-center justify-content-center vh-100 scanline-container" role="main">
                <div className="login-card animate-in" style={{ width: '100%', maxWidth: '400px' }}>
                    <div className="text-center mb-4">
                        <h1 id="loginTitle" className="cyber-header h2 float-anim">CyberQwesta</h1>
                        <p className="text-secondary small fade-in">Secure Login</p>
                    </div>

                    <form onSubmit={handleLoginSubmit} aria-labelledby="loginTitle">
                        <div className="mb-3">
                            <label htmlFor="loginEmail">Enter Email</label>
                            <input 
                                type="email" 
                                id="loginEmail" 
                                name="email" 
                                className="form-control" 
                                placeholder="hero@mail.com" 
                                required 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="username email" 
                                inputMode="email"
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="loginPass">Password for Login</label>
                            <div className="input-group">
                                <input 
                                    type={showPassword ? 'text' : 'password'} 
                                    id="loginPass" 
                                    name="password" 
                                    className="form-control" 
                                    placeholder="••••••••" 
                                    required 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="current-password"
                                />
                                <button 
                                    className="btn btn-outline-info" 
                                    type="button" 
                                    onClick={() => {
                                        playSound('click');
                                        setShowPassword(!showPassword);
                                    }}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>
                        
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <button 
                                type="button" 
                                className="btn btn-link text-info small text-decoration-none p-0 border-0"
                                onClick={() => {
                                    playSound('click');
                                    setIsForgotOpen(true);
                                }}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-login w-100 py-3"
                            onClick={() => playSound('click')}
                        >
                            Login
                        </button>
                    </form>

                    <div className="text-center mt-4">
                        <p className="small text-secondary">New here? <Link to="/signup" className="text-info text-decoration-none fw-bold" onClick={() => playSound('click')}>Create Profile</Link></p>
                    </div>
                </div>
            </main>

            <ForgotModal isOpen={isForgotOpen} onClose={() => setIsForgotOpen(false)} />
        </div>
    );
}
