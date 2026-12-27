import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { toast } from 'react-toastify';

export default function Signup() {
    const { signup, playSound, currentUser } = useApp();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        document.title = "CyberQwesta | Sign Up";
        if (currentUser) {
            navigate('/dashboard');
        }
    }, [currentUser, navigate]);

    const handleSignupSubmit = async (event) => {
        event.preventDefault();
        try {
            await signup(email, username, password);
            toast.success("Profile created! Welcome to CyberQwesta.");
            navigate('/');
        } catch (err) {
            playSound('error');
            toast.error(err.message);
        }
    };


    return (
        <div className="signup-page">
            <nav className="navbar px-4">
                <Link to="/" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Login</Link>
            </nav>

            <div className="container d-flex align-items-center justify-content-center vh-100 scanline-container">
                <div className="signup-card animate-in card p-4" style={{ width: '100%', maxWidth: '450px' }}>
                    <div className="text-center mb-4">
                        <h2 className="cyber-header float-anim">Create Profile</h2>
                        <p className="text-secondary small fade-in">Create your account to start playing</p>
                    </div>

                    <form onSubmit={handleSignupSubmit}>
                        <div className="mb-3">
                            <label htmlFor="regEmail">Registered Email</label>
                            <input 
                                type="email" 
                                id="regEmail" 
                                className="form-control" 
                                placeholder="hero@mail.com" 
                                required 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="regUser">Your Nickname</label>
                            <input 
                                type="text" 
                                id="regUser" 
                                className="form-control" 
                                placeholder="Choose a nickname..." 
                                required 
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="regPass">Create Password</label>
                            <input 
                                type="password" 
                                id="regPass" 
                                className="form-control" 
                                placeholder="••••••••" 
                                required 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn btn-info w-100 py-3 fw-bold"
                            onClick={() => playSound('click')}
                        >
                            Create Account
                        </button>
                    </form>

                    <div className="text-center mt-4">
                        <p className="text-secondary small">Already have an account?{' '}
                            <Link to="/" className="text-info text-decoration-none" onClick={() => playSound('click')}>Login Here</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
