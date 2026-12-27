import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { toast } from 'react-toastify';

export default function Missions() {
    const { currentUser, playSound, fetchFreshUser } = useApp();
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "CyberQwesta | Available Missions";
        if (!currentUser) {
            navigate('/');
            return;
        }
        fetchFreshUser();
    }, []);

    if (!currentUser) return null;

    const completed = currentUser.completedMissionsList || [];
    
    // Easy Completed Count
    const easyCount = ['PHISHING', 'UPI', 'SOCIAL'].filter(t => completed.includes(t)).length;
    // Medium Completed Count
    const mediumCount = ['PRIVACY', 'INTERN', 'MALWARE', 'WIFI'].filter(t => completed.includes(t)).length;

    const isMediumLocked = easyCount < 2;
    const isHardLocked = mediumCount < 2;

    const handleMissionClick = (e, difficulty, type) => {
        if (difficulty === 'Medium' && isMediumLocked) {
            e.preventDefault();
            playSound('error');
            toast.warning('Unlock by completing at least 2 EASY missions first!');
        } else if (difficulty === 'Hard' && isHardLocked) {
            e.preventDefault();
            playSound('error');
            toast.warning('Unlock by completing at least 2 MEDIUM missions first!');
        } else {
            playSound('click');
        }
    };


    return (
        <div className="min-vh-100">
            <nav className="navbar navbar-expand-lg mb-4">
                <div className="container">
                    <Link className="navbar-brand text-info" to="/dashboard" onClick={() => playSound('click')}>
                        <span style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1.5rem' }}>CyberQwesta</span>
                    </Link>
                    <div className="d-flex gap-2 gap-lg-3 flex-wrap">
                        <Link to="/dashboard" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Dashboard</Link>
                        <Link to="/missions" className="btn btn-info btn-sm" onClick={() => playSound('click')}>Missions</Link>
                        <Link to="/leaderboard" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Leaderboard</Link>
                        <Link to="/progress" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Progress</Link>
                        <Link to="/profile" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Profile</Link>
                        <button className="btn btn-danger btn-sm" onClick={() => { playSound('click'); navigate('/logout'); }}>Logout</button>
                    </div>
                </div>
            </nav>

            <div className="container pb-5">
                <h1 className="cyber-header text-center mb-5 text-info" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', textTransform: 'none' }}>
                    Available Learning Missions
                </h1>

                <div id="missions-content" className="row g-3 g-lg-4">
                    {/* Easy Missions */}
                    <div className="col-md-6 col-lg-4">
                        <Link 
                            to="/game?type=PHISHING" 
                            className="mission-card animate-in glow-on-hover" 
                            style={{ animationDelay: '0.1s' }}
                            onClick={(e) => handleMissionClick(e, 'Easy', 'PHISHING')}
                        >
                            <span className="float-anim">📧</span>
                            <h5>Spot Fake Messages</h5>
                            <p className="small text-secondary mb-0 text-center">Learn how to spot messages that try to trick you.</p>
                            <div className="difficulty-badge diff-easy mt-2">Easy</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <Link 
                            to="/game?type=UPI" 
                            className="mission-card animate-in glow-on-hover" 
                            style={{ animationDelay: '0.2s' }}
                            onClick={(e) => handleMissionClick(e, 'Easy', 'UPI')}
                        >
                            <span className="float-anim">💸</span>
                            <h5>Safe Money Payments</h5>
                            <p className="small text-secondary mb-0 text-center">How to pay safely using phone apps.</p>
                            <div className="difficulty-badge diff-easy mt-2">Easy</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <Link 
                            to="/game?type=SOCIAL" 
                            className="mission-card animate-in glow-on-hover" 
                            style={{ animationDelay: '0.3s' }}
                            onClick={(e) => handleMissionClick(e, 'Easy', 'SOCIAL')}
                        >
                            <span className="float-anim">👥</span>
                            <h5>Social Media Traps</h5>
                            <p className="small text-secondary mb-0 text-center">Spot tricks and scammers on Facebook, WhatsApp & Instagram.</p>
                            <div className="difficulty-badge diff-easy mt-2">Easy</div>
                        </Link>
                    </div>

                    {/* Medium Missions */}
                    <div className="col-md-6 col-lg-4">
                        <Link 
                            to="/game?type=PRIVACY" 
                            className={`mission-card animate-in glow-on-hover ${isMediumLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '0.4s',
                                opacity: isMediumLocked ? 0.6 : 1,
                                cursor: isMediumLocked ? 'not-allowed' : 'pointer',
                                filter: isMediumLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Medium', 'PRIVACY')}
                        >
                            <span className="float-anim">🛡️</span>
                            <h5>Keeping Secrets Safe</h5>
                            <p className="small text-secondary mb-0 text-center">How to keep your phone number, ID, and address secret.</p>
                            <div className="difficulty-badge diff-medium mt-2">Medium</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4">
                        <Link 
                            to="/game?type=INTERN" 
                            className={`mission-card animate-in glow-on-hover ${isMediumLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '0.5s',
                                opacity: isMediumLocked ? 0.6 : 1,
                                cursor: isMediumLocked ? 'not-allowed' : 'pointer',
                                filter: isMediumLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Medium', 'INTERN')}
                        >
                            <span className="float-anim">💼</span>
                            <h5>Spotting Fake Jobs</h5>
                            <p className="small text-secondary mb-0 text-center">Learn how to avoid online registration fee scams.</p>
                            <div className="difficulty-badge diff-medium mt-2">Medium</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4" id="mission-malware">
                        <Link 
                            to="/game?type=MALWARE" 
                            className={`mission-card animate-in glow-on-hover ${isMediumLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '0.6s',
                                opacity: isMediumLocked ? 0.6 : 1,
                                cursor: isMediumLocked ? 'not-allowed' : 'pointer',
                                filter: isMediumLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Medium', 'MALWARE')}
                        >
                            <span className="float-anim">🦠</span>
                            <h5>Blocking Bad Downloads</h5>
                            <p className="small text-secondary mb-0 text-center">Keep bad files and tracking programs out of your device.</p>
                            <div className="difficulty-badge diff-medium mt-2">Medium</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4" id="mission-wifi">
                        <Link 
                            to="/game?type=WIFI" 
                            className={`mission-card animate-in glow-on-hover ${isMediumLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '0.7s',
                                opacity: isMediumLocked ? 0.6 : 1,
                                cursor: isMediumLocked ? 'not-allowed' : 'pointer',
                                filter: isMediumLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Medium', 'WIFI')}
                        >
                            <span className="float-anim">🌐</span>
                            <h5>Safe Public Internet</h5>
                            <p className="small text-secondary mb-0 text-center">Browse safely when using free public Wi-Fi networks.</p>
                            <div className="difficulty-badge diff-medium mt-2">Medium</div>
                        </Link>
                    </div>

                    {/* Hard Missions */}
                    <div className="col-md-6 col-lg-4" id="mission-identity">
                        <Link 
                            to="/game?type=IDENTITY" 
                            className={`mission-card animate-in glow-on-hover ${isHardLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '0.8s',
                                opacity: isHardLocked ? 0.6 : 1,
                                cursor: isHardLocked ? 'not-allowed' : 'pointer',
                                filter: isHardLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Hard', 'IDENTITY')}
                        >
                            <span className="float-anim">🆔</span>
                            <h5>Avoiding Impostors</h5>
                            <p className="small text-secondary mb-0 text-center">Learn how to spot phone callers pretending to be bank staff.</p>
                            <div className="difficulty-badge diff-hard mt-2">Hard</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4" id="mission-ai">
                        <Link 
                            to="/game?type=AI_SECURITY" 
                            className={`mission-card animate-in glow-on-hover ${isHardLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '0.9s',
                                opacity: isHardLocked ? 0.6 : 1,
                                cursor: isHardLocked ? 'not-allowed' : 'pointer',
                                filter: isHardLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Hard', 'AI_SECURITY')}
                        >
                            <span className="text-info float-anim">🤖</span>
                            <h5>Staying Safe with AI</h5>
                            <p className="small text-secondary mb-0 text-center">Spot fake deepfake calls and secure photo cartoon generators.</p>
                            <div className="difficulty-badge diff-hard mt-2">Hard</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4" id="mission-endpoint">
                        <Link 
                            to="/game?type=ENDPOINT" 
                            className={`mission-card animate-in glow-on-hover ${isHardLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '1.0s',
                                opacity: isHardLocked ? 0.6 : 1,
                                cursor: isHardLocked ? 'not-allowed' : 'pointer',
                                filter: isHardLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Hard', 'ENDPOINT')}
                        >
                            <span className="float-anim">💻</span>
                            <h5>Securing Your Devices</h5>
                            <p className="small text-secondary mb-0 text-center">Learn when to update browser software and erase old phones.</p>
                            <div className="difficulty-badge diff-hard mt-2">Hard</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4" id="mission-scada">
                        <Link 
                            to="/game?type=SCADA" 
                            className={`mission-card animate-in glow-on-hover ${isHardLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '1.1s',
                                opacity: isHardLocked ? 0.6 : 1,
                                cursor: isHardLocked ? 'not-allowed' : 'pointer',
                                filter: isHardLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Hard', 'SCADA')}
                        >
                            <span className="float-anim">🏭</span>
                            <h5>Protecting Public Systems</h5>
                            <p className="small text-secondary mb-0 text-center">Follow safety guidelines at power plants and water filters.</p>
                            <div className="difficulty-badge diff-hard mt-2">Hard</div>
                        </Link>
                    </div>
                    <div className="col-md-6 col-lg-4" id="mission-cloud">
                        <Link 
                            to="/game?type=CLOUD" 
                            className={`mission-card animate-in glow-on-hover ${isHardLocked ? 'locked' : ''}`}
                            style={{ 
                                animationDelay: '1.2s',
                                opacity: isHardLocked ? 0.6 : 1,
                                cursor: isHardLocked ? 'not-allowed' : 'pointer',
                                filter: isHardLocked ? 'grayscale(50%)' : 'none'
                            }}
                            onClick={(e) => handleMissionClick(e, 'Hard', 'CLOUD')}
                        >
                            <span className="float-anim">☁️</span>
                            <h5>Storing Files Online Safely</h5>
                            <p className="small text-secondary mb-0 text-center">Share folders by email and backup important sheets.</p>
                            <div className="difficulty-badge diff-hard mt-2">Hard</div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
