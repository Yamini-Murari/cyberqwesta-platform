import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { toast } from 'react-toastify';

const badgeMap = [
    { key: "PHISHING", label: "Fake Messages Detector", icon: "📧" },
    { key: "UPI", label: "Safe Payments Master", icon: "💸" },
    { key: "SOCIAL", label: "Media Trap Dodger", icon: "👥" },
    { key: "PRIVACY", label: "Secret Protector", icon: "🛡️" },
    { key: "INTERN", label: "Job Fraud Spotter", icon: "💼" },
    { key: "MALWARE", label: "Download Blocker", icon: "🦠" },
    { key: "WIFI", label: "Public Net Guardian", icon: "🌐" },
    { key: "IDENTITY", label: "Impostor Spotter", icon: "🆔" },
    { key: "AI_SECURITY", label: "AI Safety Expert", icon: "🤖" },
    { key: "ENDPOINT", label: "Device Safe Keeper", icon: "💻" },
    { key: "SCADA", label: "System Safeguard", icon: "🏭" },
    { key: "CLOUD", label: "Cloud File Sentinel", icon: "☁️" }
];

export default function Profile() {
    const { currentUser, settings, updateSettings, updateProfile, playSound } = useApp();
    const navigate = useNavigate();

    // Account Edit States
    const [editUsername, setEditUsername] = useState('');
    const [editPassword, setEditPassword] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    // Mock preferences
    const [selectedLanguage, setSelectedLanguage] = useState('English');
    const [emailAlerts, setEmailAlerts] = useState(true);

    useEffect(() => {
        document.title = "CyberQwesta | Profile Center";
        if (!currentUser) {
            navigate('/');
            return;
        }
        setEditUsername(currentUser.username || '');
    }, [currentUser]);

    const handleSaveAccountSettings = async (e) => {
        e.preventDefault();
        playSound('click');
        setIsSaving(true);
        try {
            await updateProfile(editUsername, editPassword);
            toast.success('Settings updated successfully!');
            setEditPassword('');
        } catch (err) {
            playSound('error');
            toast.error("Failed to save: " + err.message);
        } finally {
            setIsSaving(false);
        }
    };


    const handleThemeToggle = (checked) => {
        playSound('click');
        updateSettings({ lightTheme: checked });
    };

    const handleSoundsToggle = (checked) => {
        playSound('click');
        updateSettings({ sounds: checked });
    };

    const handleCelebrationsToggle = (checked) => {
        playSound('click');
        updateSettings({ celebrations: checked });
    };

    const handlePrintCertificate = () => {
        playSound('correct');
        document.body.classList.add('printing-certificate');
        window.print();
        const cleanup = () => {
            document.body.classList.remove('printing-certificate');
            window.removeEventListener('afterprint', cleanup);
        };
        window.addEventListener('afterprint', cleanup);
        setTimeout(cleanup, 2000);
    };

    if (!currentUser) return null;

    // Gamification values
    const xp = currentUser.score || 0;
    const currentLevel = 1 + Math.floor(xp / 1000);
    const completedList = currentUser.completedMissionsList || [];
    const totalBadges = completedList.length;

    // Rank Calculation
    let rank = "Beginner";
    if (xp >= 3000) rank = "Cyber Hero";
    else if (xp >= 1500) rank = "Cyber Guard";
    else if (xp >= 500) rank = "Junior Guardian";

    // Milestones calculations
    const milestone1 = 500;
    const milestone2 = 1500;
    const milestone3 = 3000;

    const getMilestoneStatus = (threshold) => {
        return xp >= threshold ? "Unlocked! 🎉" : `${xp} / ${threshold} XP`;
    };

    return (
        <div className="min-vh-100 pb-5">
            {/* Header */}
            <nav className="navbar navbar-dark border-bottom border-info px-4 mb-4">
                <Link to="/dashboard" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Dashboard</Link>
                <span className="cyber-header h5 mb-0" style={{ textTransform: 'none' }}>Profile Center</span>
                <span style={{ fontSize: '1.5rem' }}>🧙‍♂️</span>
            </nav>

            <div className="container">
                <div className="row g-4">
                    {/* LEFT PANEL: My Profile Card & Preferences */}
                    <div className="col-lg-4 animate-in">
                        <div className="card text-center mb-4">
                            <div className="position-relative d-inline-block mx-auto mb-3">
                                <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center mx-auto shadow" style={{ width: '100px', height: '100px', fontSize: '3rem', background: 'linear-gradient(135deg, var(--accent-color) 0%, var(--accent-secondary) 100%)' }}>
                                    🧙‍♂️
                                </div>
                                <span className="position-absolute bottom-0 end-0 badge rounded-pill bg-info text-dark border border-dark px-2 py-1" style={{ fontSize: '0.75rem' }}>Lvl {currentLevel}</span>
                            </div>
                            <h4 className="fw-bold mb-1">{currentUser.username}</h4>
                            <p className="small text-secondary mb-3">{currentUser.email}</p>
                            
                            <div className="p-2 rounded bg-opacity-25 bg-secondary text-center mb-3">
                                <small className="text-info fw-bold d-block">TOTAL PROGRESS SCORE</small>
                                <h4 className="fw-bold text-white mb-0 mt-1" style={{ color: 'var(--text-color) !important' }}>{xp} XP</h4>
                            </div>

                            {/* Learning Progress statistics */}
                            <div className="text-start border-top border-secondary border-opacity-25 pt-3 mt-2">
                                <h6 className="profile-section-title" style={{ fontSize: '0.9rem' }}>Learning Progress</h6>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small text-secondary">Missions Available:</span>
                                    <span className="small fw-bold">12 / 12</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small text-secondary">Quizzes Solved:</span>
                                    <span className="small fw-bold text-success">{totalBadges} Completed</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small text-secondary">Learning Streak:</span>
                                    <span className="small fw-bold text-warning">🔥 3 Days</span>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span className="small text-secondary">Honorary Rank:</span>
                                    <span className="small fw-bold text-info">{rank}</span>
                                </div>
                            </div>
                        </div>

                        {/* Personal Preferences */}
                        <div className="card">
                            <h6 className="profile-section-title" style={{ fontSize: '0.9rem' }}>Personal Preferences</h6>
                            
                            <div className="form-check form-switch mb-3 text-start">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    role="switch" 
                                    id="prefTheme"
                                    checked={!!settings.lightTheme}
                                    onChange={(e) => handleThemeToggle(e.target.checked)}
                                />
                                <label className="form-check-label text-start" htmlFor="prefTheme">Use Light Mode</label>
                            </div>

                            <div className="form-check form-switch mb-3 text-start">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    role="switch" 
                                    id="prefSounds"
                                    checked={settings.sounds === undefined ? true : !!settings.sounds}
                                    onChange={(e) => handleSoundsToggle(e.target.checked)}
                                />
                                <label className="form-check-label text-start" htmlFor="prefSounds">Sound Effects</label>
                            </div>

                            <div className="form-check form-switch mb-3 text-start">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    role="switch" 
                                    id="prefCelebrations"
                                    checked={settings.celebrations === undefined ? true : !!settings.celebrations}
                                    onChange={(e) => handleCelebrationsToggle(e.target.checked)}
                                />
                                <label className="form-check-label text-start" htmlFor="prefCelebrations">Celebration Animations</label>
                            </div>

                            <div className="mb-3 text-start">
                                <label htmlFor="prefLang" className="small text-muted mb-1">Language Selection</label>
                                <select 
                                    id="prefLang" 
                                    className="form-select form-control"
                                    value={selectedLanguage}
                                    onChange={(e) => { playSound('click'); setSelectedLanguage(e.target.value); }}
                                >
                                    <option value="English">English</option>
                                    <option value="Hindi">Hindi (हिंदी)</option>
                                    <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                                    <option value="Tamil">Tamil (தமிழ்)</option>
                                </select>
                            </div>

                            <div className="form-check text-start">
                                <input 
                                    className="form-check-input" 
                                    type="checkbox" 
                                    id="prefAlerts"
                                    checked={emailAlerts}
                                    onChange={(e) => { playSound('click'); setEmailAlerts(e.target.checked); }}
                                />
                                <label className="form-check-label text-start" htmlFor="prefAlerts">Receive weekly internet safety tips</label>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANEL: Milestones, Settings form & badges */}
                    <div className="col-lg-8 animate-in" style={{ animationDelay: '0.1s' }}>
                        
                        {/* Score Progression & Milestones */}
                        <div className="card mb-4">
                            <h6 className="profile-section-title" style={{ fontSize: '0.9rem' }}>Honorary Milestones</h6>
                            <div className="mb-4">
                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small text-secondary">Progress to next honor:</span>
                                    <span className="small fw-bold text-info">{xp} Total XP</span>
                                </div>
                                <div className="progress" style={{ height: '12px', background: 'rgba(255,255,255,0.08)' }}>
                                    <div 
                                        className="progress-bar bg-success" 
                                        style={{ width: `${Math.min((xp / 3000) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="row g-3 text-center">
                                <div className="col-md-4">
                                    <div className={`p-3 rounded border ${xp >= milestone1 ? 'border-success bg-success bg-opacity-10' : 'border-secondary opacity-50'}`}>
                                        <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                                        <h6 className="fw-bold mt-1 mb-0" style={{ fontSize: '0.95rem' }}>Junior Guardian</h6>
                                        <small className="text-secondary">{getMilestoneStatus(milestone1)}</small>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className={`p-3 rounded border ${xp >= milestone2 ? 'border-success bg-success bg-opacity-10' : 'border-secondary opacity-50'}`}>
                                        <span style={{ fontSize: '1.5rem' }}>⚔️</span>
                                        <h6 className="fw-bold mt-1 mb-0" style={{ fontSize: '0.95rem' }}>Cyber Guard</h6>
                                        <small className="text-secondary">{getMilestoneStatus(milestone2)}</small>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className={`p-3 rounded border ${xp >= milestone3 ? 'border-success bg-success bg-opacity-10' : 'border-secondary opacity-50'}`}>
                                        <span style={{ fontSize: '1.5rem' }}>👑</span>
                                        <h6 className="fw-bold mt-1 mb-0" style={{ fontSize: '0.95rem' }}>Cyber Hero</h6>
                                        <small className="text-secondary">{getMilestoneStatus(milestone3)}</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Certificate Generator Card (requires at least 3 completed quizzes) */}
                        {totalBadges >= 3 && (
                            <div className="card mb-4" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)', borderColor: '#10b981' }}>
                                <div className="row align-items-center">
                                    <div className="col-md-8 text-start">
                                        <h5 className="fw-bold text-success mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>🎓 Claim Your Safety Certificate!</h5>
                                        <p className="small text-secondary mb-0">Congratulations! You have completed {totalBadges} learning missions. You are now officially recognized as a Cyber Hero.</p>
                                    </div>
                                    <div className="col-md-4 text-center mt-3 mt-md-0">
                                        <button onClick={handlePrintCertificate} className="btn btn-info py-2 px-3 fw-bold w-100">
                                            🖨️ Print Certificate
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Privacy & Safety / Account Settings */}
                        <div className="card mb-4">
                            <h6 className="profile-section-title" style={{ fontSize: '0.9rem' }}>Control your account settings</h6>
                            <form onSubmit={handleSaveAccountSettings}>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="accountUser">My Nickname</label>
                                        <input 
                                            type="text" 
                                            id="accountUser" 
                                            className="form-control"
                                            value={editUsername}
                                            onChange={(e) => setEditUsername(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="accountPass">Change Password</label>
                                        <input 
                                            type="password" 
                                            id="accountPass" 
                                            className="form-control"
                                            placeholder="Leave blank to keep current"
                                            value={editPassword}
                                            onChange={(e) => setEditPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button type="submit" disabled={isSaving} className="btn btn-info py-2 px-4 mt-2">
                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                </button>
                            </form>
                        </div>

                        {/* Achievement Gallery */}
                        <div className="card">
                            <h6 className="profile-section-title" style={{ fontSize: '0.9rem' }}>My Badge Room ({totalBadges} / 12)</h6>
                            <p className="small text-secondary mb-4">Earn badge trophies by answering quizzes. Unlocked badges will shine in color!</p>
                            
                            <div className="row g-3">
                                {badgeMap.map((badge) => {
                                    const isEarned = completedList.includes(badge.key);
                                    return (
                                        <div key={badge.key} className="col-md-4 col-6">
                                            <div 
                                                className="stat-box p-3 text-center"
                                                style={{
                                                    opacity: isEarned ? 1 : 0.45,
                                                    border: isEarned ? '1px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.05)',
                                                    background: isEarned ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)' : 'rgba(0,0,0,0.15)',
                                                    filter: isEarned ? 'none' : 'grayscale(100%)'
                                                }}
                                            >
                                                <span style={{ fontSize: '2.5rem', display: 'block' }} className={isEarned ? 'float-anim' : ''}>
                                                    {isEarned ? '🏆' : '🔒'}
                                                </span>
                                                <div className="small text-info fw-bold mt-2" style={{ fontSize: '0.8rem' }}>
                                                    {badge.label}
                                                </div>
                                                <div className="text-secondary" style={{ fontSize: '0.7rem', marginTop: '2px' }}>
                                                    {badge.icon} {isEarned ? 'Unlocked!' : 'Locked'}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Printable Certificate Template (hidden on screen, visible during window.print()) */}
            <div className="certificate-print-wrapper">
                <div style={{ marginTop: '50px', border: '5px solid #6366f1', padding: '40px', borderRadius: '12px' }}>
                    <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: '800', fontSize: '3rem', color: '#6366f1' }}>CyberQwesta ACADEMY</h1>
                    <p style={{ fontSize: '1.25rem', fontStyle: 'italic', marginTop: '20px' }}>This honorary certificate is proudly awarded to</p>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '30px 0', borderBottom: '2px solid #6366f1', display: 'inline-block', paddingBottom: '10px' }}>
                        {currentUser.username.toUpperCase()}
                    </h2>
                    <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
                        For successfully completing digital safety training missions and demonstrating outstanding knowledge in protecting personal information, making safe payments, and spotting online scams.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '60px' }}>
                        <div>
                            <strong style={{ fontSize: '1.5rem', display: 'block' }}>{xp} XP</strong>
                            <span style={{ fontSize: '0.9rem', color: '#64748b' }}>TOTAL SCORE</span>
                        </div>
                        <div>
                            <strong style={{ fontSize: '1.5rem', display: 'block' }}>{rank.toUpperCase()}</strong>
                            <span style={{ fontSize: '0.9rem', color: '#64748b' }}>ACADEMIC RANK</span>
                        </div>
                    </div>
                    <div style={{ marginTop: '80px', borderTop: '1px solid #cbd5e1', width: '250px', margin: '80px auto 0 auto', paddingTop: '10px' }}>
                        <p style={{ fontWeight: 'bold', fontSize: '1rem', marginBottom: '0' }}>CyberQwesta Academy Director</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
