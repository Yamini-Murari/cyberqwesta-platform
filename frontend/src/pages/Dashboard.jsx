import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SettingsPanel from '../components/SettingsPanel';
import ProfileModal from '../components/ProfileModal';
import { toast } from 'react-toastify';

const scannerData = [
    { text: "Hey! Just checking in. Are you free for coffee later? - Mom", ans: "HUMAN", reason: "Casual tone, specific context." },
    { text: "Dear User, we have detected a suspicious login from a different location. Please follow the instructions to reset your password.", ans: "AI", reason: "Formal tone, common template used by AI bots." },
    { text: "OMG you won't believe what happened at work today! I'll call you in 5 mins.", ans: "HUMAN", reason: "Emotional urgency, natural abbreviation." }
];

const safetyTips = [
    "Never share your UPI PIN with anyone, even if they claim to call from Google Pay or your bank.",
    "If you get a call saying a relative is in trouble, hang up and call them back on their saved number.",
    "Double-check the sender's email before clicking on links in warning messages.",
    "A password should be long and contain numbers, special symbols, and capitalized words.",
    "Avoid downloading app files from unofficial websites; stick to official app stores.",
    "Utility bill warnings sent by unknown text senders are almost always fake traps to steal money.",
    "Do not log into your private bank accounts when using open, password-free public Wi-Fi networks.",
    "Wipe your old devices with a full factory reset before giving them away or throwing them out.",
    "When sharing cloud folders, enter the person's email directly instead of creating public link codes.",
    "Be careful of cartoon photo generators; read their policies to see if they save your face data."
];

export default function Dashboard() {
    const { currentUser, updateProgress, fetchFreshUser, playSound, fetchAiInsights } = useApp();
    const navigate = useNavigate();

    // Modal and Offcanvas states
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Score & Rank states
    const [scoreDisplay, setScoreDisplay] = useState(0);
    const [rank, setRank] = useState('Beginner');

    // AI Neural link text
    const [aiText, setAiText] = useState('');

    // AI Scanner mini-game states
    const [scannerIndex, setScannerIndex] = useState(0);
    const [scannerState, setScannerState] = useState('guide'); // 'guide', 'success', 'error'
    const [scannerFeedback, setScannerFeedback] = useState('');
    const [showControls, setShowControls] = useState(true);

    // Daily Safety Tip index
    const [tipIndex, setTipIndex] = useState(0);

    // AI Insights states
    const [insights, setInsights] = useState(null);
    const [insightsLoading, setInsightsLoading] = useState(true);

    // Streak mock
    const userStreak = 3; 


    useEffect(() => {
        document.title = "CyberQwesta | Dashboard";
        if (!currentUser) {
            navigate('/');
            return;
        }

        const loadDashboardData = async () => {
            await fetchFreshUser();
            try {
                const data = await fetchAiInsights(currentUser.email);
                setInsights(data);
            } catch (err) {
                console.error("Failed to load AI insights:", err);
            } finally {
                setInsightsLoading(false);
            }
        };
        loadDashboardData();
    }, [currentUser?.score]);


    // Animate score and update rank when currentUser score changes
    useEffect(() => {
        if (!currentUser) return;

        const xp = currentUser.score || 0;
        
        // Calculate Rank
        let calculatedRank = "Beginner";
        if (xp >= 3000) calculatedRank = "Cyber Hero";
        else if (xp >= 1500) calculatedRank = "Cyber Guard";
        else if (xp >= 500) calculatedRank = "Junior Guardian";
        setRank(calculatedRank);

        // Animate counter
        let start = scoreDisplay;
        const duration = 1000;
        const startTime = performance.now();
        let frameId;

        const tick = (now) => {
            const p = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(start + (xp - start) * eased);
            setScoreDisplay(val);
            if (p < 1) {
                frameId = requestAnimationFrame(tick);
            }
        };
        frameId = requestAnimationFrame(tick);

        // Neural link typewriter message
        let msg = "";
        if (xp === 0) {
            msg = "You are ready to begin! Click 'Available Missions' below to start your journey.";
        } else if (xp > 3000) {
            msg = "Excellent work, Cyber Hero! You are keeping your digital space safe and secure.";
        } else {
            msg = `Your score is ${xp}. You are doing great! Try another mission to unlock new achievements.`;
        }

        // Run Typewriter
        let i = 0;
        setAiText('');
        const timer = setInterval(() => {
            if (i < msg.length) {
                setAiText(prev => prev + msg.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, 30);

        return () => {
            cancelAnimationFrame(frameId);
            clearInterval(timer);
        };
    }, [currentUser?.score]);

    // Handle Threat Scanner choice
    const handleScan = async (choice) => {
        const item = scannerData[scannerIndex];
        setShowControls(false);

        if (choice === item.ans) {
            setScannerFeedback("✓ Correct! " + item.reason);
            setScannerState('success');
            playSound('correct');
            if (currentUser) {
                try {
                    await updateProgress(null, 50, false);
                } catch (e) {
                    console.error(e);
                }
            }
        } else {
            setScannerFeedback("⚠️ Not quite. " + item.reason);
            setScannerState('error');
            playSound('error');
        }

        // Progress to next scanner items after 3 seconds
        setTimeout(() => {
            setScannerIndex((prev) => (prev + 1) % scannerData.length);
            setScannerFeedback('');
            setScannerState('guide');
            setShowControls(true);
        }, 3000);
    };

    const handleNextTip = () => {
        playSound('click');
        setTipIndex((prev) => (prev + 1) % safetyTips.length);
    };

    if (!currentUser) return null;

    // Gamification values
    const currentLevel = 1 + Math.floor((currentUser.score || 0) / 1000);
    const xpInCurrentLevel = (currentUser.score || 0) % 1000;
    const xpProgressBarWidth = Math.min((xpInCurrentLevel / 1000) * 100, 100);

    const handleChestClick = () => {
        playSound('click');
        toast.info("🎁 Mystery Box: Complete 2 more missions to unlock a secret reward!");
    };

    return (
        <div className="min-vh-100">
            {/* Header */}
            <nav className="navbar navbar-dark border-bottom border-info px-4">
                <span className="cyber-header h4 mb-0 header-glitch">CyberQwesta</span>
                <div className="d-flex gap-2 flex-wrap">
                    <Link to="/missions" className="btn btn-sm btn-outline-info" onClick={() => playSound('click')}>Missions</Link>
                    <Link to="/check-message" className="btn btn-sm btn-outline-info" onClick={() => playSound('click')}>Check Message</Link>
                    <Link to="/cyber-buddy" className="btn btn-sm btn-outline-info" onClick={() => playSound('click')}>Cyber Buddy</Link>
                    <Link to="/leaderboard" className="btn btn-sm btn-outline-info" onClick={() => playSound('click')}>Leaderboard</Link>
                    <Link to="/progress" className="btn btn-sm btn-outline-info" onClick={() => playSound('click')}>Progress</Link>
                    <button className="btn btn-sm btn-outline-info" onClick={() => { playSound('click'); setIsSettingsOpen(true); }}>Settings</button>
                    <Link to="/profile" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Profile</Link>
                </div>
            </nav>


            <div className="container mt-4 pb-5">
                <div className="row g-4">
                    {/* Welcome & Stats Area */}
                    <div className="col-12 animate-in">
                        <div className="card p-4" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)' }}>
                            <div className="row align-items-center">
                                <div className="col-md-7">
                                    <h2 className="cyber-header mb-1" style={{ fontSize: '2rem', textTransform: 'none' }}>Welcome back, Cyber Hero!</h2>
                                    <p className="text-secondary mb-3">You are doing an amazing job keeping your personal information safe.</p>
                                    
                                    {/* Level & XP Progress */}
                                    <div className="mb-2 d-flex justify-content-between align-items-center">
                                        <span className="fw-bold text-info">Level {currentLevel}</span>
                                        <small className="text-secondary">{xpInCurrentLevel} / 1000 XP to Level {currentLevel + 1}</small>
                                    </div>
                                    <div className="progress mb-3" style={{ height: '8px', background: 'rgba(255,255,255,0.08)' }}>
                                        <div className="progress-bar bg-info" style={{ width: `${xpProgressBarWidth}%` }}></div>
                                    </div>
                                </div>
                                <div className="col-md-5 d-flex justify-content-around align-items-center text-center mt-3 mt-md-0 border-start border-secondary border-opacity-25">
                                    <div style={{ cursor: 'pointer' }} onClick={() => { playSound('streak'); toast.success("🔥 Streak Milestone: You are on a 3-day learning streak! Keep playing every day to keep the streak alive!"); }}>
                                        <span className="streak-flame" style={{ fontSize: '2.5rem' }}>🔥</span>
                                        <h5 className="mt-1 mb-0 fw-bold">{userStreak} Day Streak</h5>
                                        <small className="text-secondary text-decoration-underline">Keep it going!</small>
                                    </div>
                                    <div>
                                        <span onClick={handleChestClick} className="reward-chest">🎁</span>
                                        <h5 className="mt-1 mb-0 fw-bold">Reward Box</h5>
                                        <small className="text-secondary text-decoration-underline" style={{ cursor: 'pointer' }}>Tap to unlock</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Neural link Alert Banner */}
                    <div className="col-12 animate-in" style={{ animationDelay: '0.1s' }}>
                        <div id="ai-alert" className="alert alert-info bg-dark border-info mb-0 py-3 bg-opacity-10">
                            <div className="d-flex align-items-center">
                                <span style={{ fontSize: '1.2rem' }} className="me-2">💡</span>
                                <small className="text-info fw-bold me-2">DAILY TIP: </small>
                                <span id="ai-alert-text" className="small fade-in">{aiText}</span>
                            </div>
                        </div>
                    </div>

                    {/* Main Stats Row */}
                    <div className="col-md-4 animate-in" style={{ animationDelay: '0.2s' }}>
                        <div className="stat-box text-center">
                            <small className="text-info fw-bold">HERO NAME</small>
                            <h4 id="dashUser" className="mt-1 mb-0 fw-bold text-white" style={{ color: 'var(--text-color) !important' }}>{currentUser.username}</h4>
                        </div>
                    </div>
                    <div className="col-md-4 animate-in" style={{ animationDelay: '0.2s' }}>
                        <div className="stat-box text-center">
                            <small className="text-info fw-bold">TOTAL SCORE</small>
                            <h4 id="dashScore" className="mt-1 mb-0 fw-bold text-white" style={{ color: 'var(--text-color) !important' }}>{scoreDisplay} XP</h4>
                        </div>
                    </div>
                    <div className="col-md-4 animate-in" style={{ animationDelay: '0.2s' }}>
                        <div className="stat-box text-center">
                            <small className="text-info fw-bold">CURRENT RANK</small>
                            <h4 id="dashRank" className="mt-1 mb-0 fw-bold text-white" style={{ color: 'var(--text-color) !important' }}>{rank}</h4>
                        </div>
                    </div>

                    {/* FEATURE 4 & 6: AI Safety Score & Personalized Learning Insights */}
                    <div className="col-lg-6 animate-in" style={{ animationDelay: '0.25s' }}>
                        <div className="card h-100 p-4" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(59, 130, 246, 0.04) 100%)' }}>
                            <h5 className="fw-bold mb-3 text-info d-flex align-items-center gap-2">
                                <span>🛡️</span> AI Safety Score
                            </h5>
                            {insightsLoading ? (
                                <div className="text-center py-4">
                                    <div className="spinner-border text-info" role="status"></div>
                                    <p className="small text-secondary mt-2">Calculating score...</p>
                                </div>
                            ) : (
                                <div className="row align-items-center">
                                    <div className="col-sm-5 text-center mb-3 mb-sm-0">
                                        <div className="position-relative d-inline-block">
                                            <svg width="120" height="120" viewBox="0 0 120 120">
                                                <circle cx="60" cy="60" r="50" fill="transparent" stroke="var(--progress-trail)" strokeWidth="10" />
                                                <circle cx="60" cy="60" r="50" fill="transparent" 
                                                    stroke={insights?.safetyScore >= 80 ? "#10b981" : insights?.safetyScore >= 60 ? "#f59e0b" : "#f43f5e"} 
                                                    strokeWidth="10" 
                                                    strokeDasharray="314.15" 
                                                    strokeDashoffset={314.15 - (314.15 * (insights?.safetyScore || 50)) / 100}
                                                    strokeLinecap="round"
                                                    transform="rotate(-90 60 60)"
                                                />
                                            </svg>
                                            <div className="position-absolute top-50 start-50 translate-middle text-center">
                                                <span className="fw-bold h2 mb-0 d-block">{insights?.safetyScore || 50}</span>
                                                <small className="text-secondary" style={{ fontSize: '0.65rem' }}>SCORE</small>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-7 text-start">
                                        <h6 className="fw-bold text-secondary mb-2" style={{ fontSize: '0.85rem' }}>Your Strengths:</h6>
                                        <div className="d-flex flex-wrap gap-1 mb-3">
                                            {insights?.strengths?.map((str, idx) => (
                                                <span key={idx} className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25" style={{ fontSize: '0.75rem' }}>
                                                    {str}
                                                </span>
                                            ))}
                                        </div>
                                        <h6 className="fw-bold text-secondary mb-2" style={{ fontSize: '0.85rem' }}>Areas to Practice:</h6>
                                        <div className="d-flex flex-wrap gap-1">
                                            {insights?.areasToPractice?.map((prac, idx) => (
                                                <span key={idx} className="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-25" style={{ fontSize: '0.75rem' }}>
                                                    {prac}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="col-lg-6 animate-in" style={{ animationDelay: '0.25s' }}>
                        <div className="card h-100 p-4" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(59, 130, 246, 0.04) 100%)' }}>
                            <h5 className="fw-bold mb-3 text-info d-flex align-items-center gap-2">
                                <span>🤖</span> Personal Learning Insights
                            </h5>
                            {insightsLoading ? (
                                <div className="text-center py-4">
                                    <div className="spinner-border text-info" role="status"></div>
                                    <p className="small text-secondary mt-2">Analyzing learning patterns...</p>
                                </div>
                            ) : (
                                <div className="d-flex flex-column h-100 justify-content-between">
                                    <p className="small text-secondary mb-3" style={{ fontSize: '0.92rem', lineHeight: '1.45' }}>
                                        "{insights?.personalizedFeedback}"
                                    </p>
                                    
                                    {/* FEATURE 3: AI recommendations links */}
                                    {insights?.recommendations && insights.recommendations.length > 0 && (
                                        <div className="mt-auto pt-2">
                                            <small className="text-info fw-bold d-block mb-2">⭐ AI Recommended Mission:</small>
                                            {insights.recommendations.map((rec, i) => (
                                                <Link 
                                                    key={i} 
                                                    to={`/game?type=${rec.type}`} 
                                                    className="btn btn-outline-info btn-sm w-100 text-start py-2 px-3 mb-2 d-flex justify-content-between align-items-center animate-in"
                                                    onClick={() => playSound('click')}
                                                    style={{ borderRadius: '12px' }}
                                                >
                                                    <div>
                                                        <span className="fw-bold d-block" style={{ fontSize: '0.85rem' }}>{rec.title}</span>
                                                        <small className="text-secondary" style={{ fontSize: '0.75rem' }}>{rec.reason}</small>
                                                    </div>
                                                    <span style={{ fontSize: '1.1rem' }}>➔</span>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>


                    {/* Widgets Grid - Challenge alongside available links */}
                    <div className="col-lg-8">
                        <div className="row g-4">
                            {/* Daily Challenge Card (Reduced height, compact) */}
                            <div className="col-md-6 animate-in" style={{ animationDelay: '0.3s' }}>
                                <div className="card compact-challenge-card h-100 p-3">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <div>
                                            <h6 className="fw-bold mb-0 text-info">🤖 Daily Scanner Challenge</h6>
                                            <small className="text-secondary">+50 XP Reward</small>
                                        </div>
                                        {scannerState === 'guide' && (
                                            <div style={{ width: '40px', height: '40px' }}>
                                                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                                                    <circle cx="32" cy="32" r="28" stroke="#7c3aed" strokeWidth="2" fill="none" opacity="0.3" />
                                                    <line x1="32" y1="32" x2="58" y2="32" stroke="#7c3aed" strokeWidth="3">
                                                        <animateTransform attributeName="transform" attributeType="XML" type="rotate" from="0 32 32" to="360 32 32" dur="2.5s" repeatCount="indefinite" />
                                                    </line>
                                                </svg>
                                            </div>
                                        )}
                                        {scannerState === 'success' && <span style={{ fontSize: '1.5rem' }}>✅</span>}
                                        {scannerState === 'error' && <span style={{ fontSize: '1.5rem' }}>❌</span>}
                                    </div>
                                    
                                    <p className="small text-secondary mb-2 italic" style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
                                        "{scannerData[scannerIndex].text}"
                                    </p>

                                    {showControls ? (
                                        <div className="d-flex gap-2 mt-auto">
                                            <button onClick={() => handleScan('HUMAN')} className="btn btn-outline-info btn-sm w-50 py-2">Real Human</button>
                                            <button onClick={() => handleScan('AI')} className="btn btn-info btn-sm w-50 py-2">Fake Bot</button>
                                        </div>
                                    ) : (
                                        <div className={`mt-auto small fw-bold ${scannerState === 'success' ? 'text-success' : 'text-danger'}`} style={{ fontSize: '0.85rem' }}>
                                            {scannerFeedback}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Daily Safety Tip Card Carousel */}
                            <div className="col-md-6 animate-in" style={{ animationDelay: '0.3s' }}>
                                <div className="card h-100 p-3 d-flex flex-column" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(124, 58, 237, 0.1) 100%)' }}>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <h6 className="fw-bold mb-0 text-info">💡 Internet Safety Tip</h6>
                                        <span style={{ fontSize: '1.2rem' }}>🌐</span>
                                    </div>
                                    <p className="small text-white mb-3" style={{ color: 'var(--text-color) !important', fontSize: '0.85rem', lineHeight: '1.4' }}>
                                        "{safetyTips[tipIndex]}"
                                    </p>
                                    <button onClick={handleNextTip} className="btn btn-outline-light btn-sm mt-auto py-2 w-100">
                                        Next Safety Tip
                                    </button>
                                </div>
                            </div>

                            {/* AI Scam Message Checker Card */}
                            <div className="col-md-6 animate-in" style={{ animationDelay: '0.35s' }}>
                                <Link to="/check-message" className="mission-card h-100 p-3 text-center" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(124, 58, 237, 0.04) 100%)' }} onClick={() => playSound('click')}>
                                    <span style={{ fontSize: '2.2rem', marginBottom: '10px' }} className="float-anim">🔍</span>
                                    <h6 className="fw-bold mb-1 text-center text-info">Check a Message</h6>
                                    <p className="small text-secondary text-center mb-0" style={{ fontSize: '0.8rem' }}>Paste SMS or WhatsApp alerts to scan for scams</p>
                                </Link>
                            </div>

                            {/* AI Cyber Mentor Chatbot Card */}
                            <div className="col-md-6 animate-in" style={{ animationDelay: '0.35s' }}>
                                <Link to="/cyber-buddy" className="mission-card h-100 p-3 text-center" style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(59, 130, 246, 0.04) 100%)' }} onClick={() => playSound('click')}>
                                    <span style={{ fontSize: '2.2rem', marginBottom: '10px' }} className="float-anim">🧙‍♂️</span>
                                    <h6 className="fw-bold mb-1 text-center text-info">Chat with Cyber Buddy</h6>
                                    <p className="small text-secondary text-center mb-0" style={{ fontSize: '0.8rem' }}>Ask your personal safety guide any question</p>
                                </Link>
                            </div>

                            {/* Available Training Missions Box */}
                            <div className="col-md-6 animate-in" style={{ animationDelay: '0.4s' }}>
                                <Link to="/missions" className="mission-card h-100 p-3 text-center" onClick={() => playSound('click')}>
                                    <span style={{ fontSize: '2.2rem', marginBottom: '10px' }} className="float-anim">🧭</span>
                                    <h6 className="fw-bold mb-1 text-center">Available Missions</h6>
                                    <p className="small text-secondary text-center mb-0" style={{ fontSize: '0.8rem' }}>Complete quizzes to earn new badges</p>
                                </Link>
                            </div>

                            {/* Quick Progress Indicator */}
                            <div className="col-md-6 animate-in" style={{ animationDelay: '0.4s' }}>
                                <Link to="/progress" className="mission-card h-100 p-3 text-center" onClick={() => playSound('click')}>
                                    <span style={{ fontSize: '2.2rem', marginBottom: '10px' }} className="float-anim">🏆</span>
                                    <h6 className="fw-bold mb-1 text-center">Your Badge Room</h6>
                                    <p className="small text-secondary text-center mb-0" style={{ fontSize: '0.8rem' }}>View all earned milestone certificates</p>
                                </Link>
                            </div>

                        </div>
                    </div>

                    {/* Sidebar / Mini Leaderboard */}
                    <div className="col-lg-4 animate-in" style={{ animationDelay: '0.5s' }}>
                        <div className="card h-100 p-3">
                            <h6 className="cyber-header text-info mb-3" style={{ fontSize: '0.9rem' }}>🌍 Top Learners Ranks</h6>
                            <div className="list-group list-group-flush leader-animated mb-3">
                                <div className="list-group-item bg-transparent border-secondary d-flex justify-content-between align-items-center py-2 px-0">
                                    <div className="d-flex align-items-center">
                                        <span className="badge bg-warning text-dark me-2">1</span>
                                        <span className="small fw-bold">Agent_Zero</span>
                                    </div>
                                    <span className="text-info small fw-bold">12,450 XP</span>
                                </div>
                                <div className="list-group-item bg-transparent border-secondary d-flex justify-content-between align-items-center py-2 px-0">
                                    <div className="d-flex align-items-center">
                                        <span className="badge bg-light text-dark me-2">2</span>
                                        <span className="small fw-bold">CyberGhost</span>
                                    </div>
                                    <span className="text-info small fw-bold">8,200 XP</span>
                                </div>
                                <div className="list-group-item bg-transparent border-secondary d-flex justify-content-between align-items-center py-2 px-0">
                                    <div className="d-flex align-items-center">
                                        <span className="badge bg-bronze text-dark me-2" style={{ background: '#cd7f32' }}>3</span>
                                        <span className="small fw-bold">NeonWraith</span>
                                    </div>
                                    <span className="text-info small fw-bold">7,850 XP</span>
                                </div>
                                <div className="list-group-item bg-info bg-opacity-10 border-info d-flex justify-content-between align-items-center py-2 px-2 rounded mt-2">
                                    <div className="d-flex align-items-center">
                                        <span className="badge bg-info text-dark me-2">9+</span>
                                        <span className="small text-info fw-bold">YOU</span>
                                    </div>
                                    <span className="text-info small fw-bold">{currentUser.score || 0} XP</span>
                                </div>
                            </div>
                            <Link to="/leaderboard" className="btn btn-sm btn-info w-100 text-center py-2 mt-auto" onClick={() => playSound('click')}>View Full Leaderboard</Link>
                        </div>
                    </div>
                </div>
            </div>

            <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
            <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
        </div>
    );
}
