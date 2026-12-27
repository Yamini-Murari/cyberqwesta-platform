import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SettingsPanel from '../components/SettingsPanel';

const missionTypes = [
    { key: "PHISHING", label: "Spot Fake Messages", icon: "📧" },
    { key: "UPI", label: "Safe Money Payments", icon: "💸" },
    { key: "SOCIAL", label: "Social Media Traps", icon: "👥" },
    { key: "PRIVACY", label: "Keeping Secrets Safe", icon: "🛡️" },
    { key: "INTERN", label: "Spotting Fake Jobs", icon: "💼" },
    { key: "MALWARE", label: "Blocking Bad Downloads", icon: "🦠" },
    { key: "WIFI", label: "Safe Public Internet", icon: "🌐" },
    { key: "IDENTITY", label: "Avoiding Impostors", icon: "🆔" },
    { key: "AI_SECURITY", label: "Staying Safe with AI", icon: "🤖" },
    { key: "ENDPOINT", label: "Securing Your Devices", icon: "💻" },
    { key: "SCADA", label: "Protecting Public Systems", icon: "🏭" },
    { key: "CLOUD", label: "Storing Files Online Safely", icon: "☁️" }
];

export default function Progress() {
    const { currentUser, fetchFreshUser, playSound } = useApp();
    const navigate = useNavigate();

    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = "CyberQwesta | Progress";
        if (!currentUser) {
            navigate('/');
            return;
        }

        const syncStats = async () => {
            await fetchFreshUser();
            setLoading(false);
        };
        syncStats();
    }, []);

    if (!currentUser) return null;

    const partialProgress = currentUser.partialProgress || {};
    const completedList = currentUser.completedMissionsList || [];

    return (
        <div className="min-vh-100 pb-5">
            <nav className="navbar px-4 mb-4">
                <Link to="/dashboard" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Dashboard</Link>
                <span className="cyber-header h5 mb-0">My Progress</span>
                <button className="btn btn-sm btn-outline-info" onClick={() => { playSound('click'); setIsSettingsOpen(true); }}>Settings</button>
            </nav>

            <div className="container">
                <div className="row">
                    <div className="col-lg-8 mx-auto">
                        {loading && (
                            <div className="stat-box mb-4 p-4" id="loading">
                                <p className="text-center text-info mb-0">Loading your mission data...</p>
                            </div>
                        )}
                        
                        {!loading && (
                            <div id="progress-content">
                                <h3 className="text-info mb-4 cyber-header">Mission Status</h3>
                                <div id="partialMissions" className="row g-3 mb-4">
                                    {missionTypes.map((mission) => {
                                        const isCompleted = completedList.includes(mission.key);
                                        const progress = parseInt(partialProgress[mission.key]) || 0;
                                        const percentage = Math.min((progress / 10) * 100, 100);

                                        return (
                                            <div key={mission.key} className="col-md-4">
                                                <div className="stat-box p-3 animate-in">
                                                    <div className="text-center mb-2">
                                                        <span style={{ fontSize: '2rem' }}>{mission.icon}</span>
                                                        <h6 className="mt-1 mb-0">{mission.label}</h6>
                                                    </div>
                                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                                        <small className="text-secondary">
                                                            {isCompleted ? '✓ Completed' : `${progress} / 10`}
                                                        </small>
                                                    </div>
                                                    <div className="progress" style={{ height: '4px', background: 'rgba(255,255,255,0.08)' }}>
                                                        <div 
                                                            className={`progress-bar ${isCompleted ? 'bg-success' : 'bg-info'}`} 
                                                            style={{ width: isCompleted ? '100%' : `${percentage}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                
                                <hr className="border-secondary mb-4" />
                                
                                <h3 className="text-info mb-4 cyber-header">Badges & Achievements</h3>
                                <div id="achievementBadges" className="row g-3">
                                    {missionTypes.map((mission) => {
                                        const isCompleted = completedList.includes(mission.key);
                                        if (!isCompleted) return null;

                                        return (
                                            <div key={`${mission.key}-badge`} className="col-md-3 mb-3">
                                                <div className="stat-box p-3 text-center glow-on-hover float-anim">
                                                    <span style={{ fontSize: '1.8rem' }}>🏆</span>
                                                    <div className="small text-info mt-1" style={{ fontSize: '0.75rem' }}>{mission.label} Master</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {completedList.length === 0 && (
                                        <div className="col-12 text-center py-4">
                                            <p className="text-secondary italic">No achievements unlocked yet. Complete a training mission to earn your first badge!</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    );
}
