import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { allScenarios } from '../assets/scenarios';
import SettingsPanel from '../components/SettingsPanel';

export default function Game() {
    const { currentUser, updateProgress, savePartialProgress, fetchFreshUser, playSound, settings, reportMistake, explainScenario } = useApp();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const missionType = searchParams.get('type');

    // Scenarios list
    const [filteredScenarios, setFilteredScenarios] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    // Gameplay UI states
    const [showOptions, setShowOptions] = useState(true);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [xpEarned, setXpEarned] = useState(0);
    const [isMissionComplete, setIsMissionComplete] = useState(false);

    // Timer states
    const [timeLeft, setTimeLeft] = useState(30);
    const [timerActive, setTimerActive] = useState(false);
    const [isTimeUp, setIsTimeUp] = useState(false);
    const timerRef = useRef(null);

    // AI explanation states
    const [explanationLoading, setExplanationLoading] = useState(false);
    const [aiExplanation, setAiExplanation] = useState(null);

    // Run once on load
    useEffect(() => {
        document.title = "CyberQwesta | Mission Arena";
        if (!currentUser) {
            navigate('/');
            return;
        }

        const filtered = allScenarios.filter(s => s.type === missionType);
        if (filtered.length === 0) {
            navigate('/missions');
            return;
        }
        setFilteredScenarios(filtered);

        // Fetch fresh state and calculate starting scenario index
        const setup = async () => {
            const freshUser = await fetchFreshUser();
            const userState = freshUser || currentUser;
            if (userState && userState.partialProgress && userState.partialProgress[missionType]) {
                const savedIndex = parseInt(userState.partialProgress[missionType]) || 0;
                if (savedIndex >= 0 && savedIndex < filtered.length) {
                    setCurrentIndex(savedIndex);
                    setXpEarned(savedIndex * 100);
                }
            }
        };
        setup();
    }, [missionType]);

    // Timer effect for Hard difficulty
    useEffect(() => {
        const scenario = filteredScenarios[currentIndex];
        if (!scenario) return;

        // Reset timer states
        setIsTimeUp(false);
        setTimeLeft(30);

        if (scenario.difficulty === 'Hard') {
            setTimerActive(true);
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        setTimerActive(false);
                        setIsTimeUp(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            setTimerActive(false);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [currentIndex, filteredScenarios]);

    const handleOptionSelect = async (opt) => {
        if (isTimeUp) return;
        
        // Stop timer
        if (timerRef.current) clearInterval(timerRef.current);
        setTimerActive(false);

        setSelectedOption(opt);
        setShowOptions(false);

        setExplanationLoading(true);
        setAiExplanation(null);

        if (opt.isCorrect) {
            playSound('correct');
            setXpEarned(prev => prev + 100);
            try {
                // Pass missionType to track category performance
                await updateProgress(missionType, 100, false); 
            } catch (e) {
                console.error(e);
            }
        } else {
            playSound('error');
            try {
                // Record mistake for personalized recommendations and safety scores
                await reportMistake(missionType); 
            } catch (e) {
                console.error(e);
            }
        }

        try {
            const result = await explainScenario(
                currentScenario.title,
                currentScenario.desc,
                opt.text,
                opt.isCorrect,
                currentScenario.type,
                opt.reason,
                opt.lesson
            );
            setAiExplanation(result);
        } catch (err) {
            console.error("AI explanation fetch failed, using default fallback:", err);
            setAiExplanation({
                explanation: opt.reason,
                lesson: opt.lesson
            });
        } finally {
            setExplanationLoading(false);
        }
    };

    const handleNext = async () => {
        playSound('acknowledge');
        const nextIdx = currentIndex + 1;
        
        // Save partial progress
        try {
            await savePartialProgress({ [missionType]: String(nextIdx) });
        } catch (e) {
            console.error(e);
        }

        if (nextIdx < filteredScenarios.length) {
            setCurrentIndex(nextIdx);
            setShowOptions(true);
            setSelectedOption(null);
            setIsTimeUp(false);
            setAiExplanation(null);
        } else {
            // Completed all scenarios
            try {
                await updateProgress(missionType, 1000, true);
            } catch (e) {
                console.error(e);
            }
            setIsMissionComplete(true);
        }
    };

    const currentScenario = filteredScenarios[currentIndex];

    if (!currentUser || !currentScenario) return null;

    const correctOption = currentScenario.options.find(o => o.isCorrect);

    // Map query key back to a friendly display category name
    const friendlyCategoryNameMap = {
        "PHISHING": "Spotting Fake Messages",
        "UPI": "Safe Money Payments",
        "SOCIAL": "Avoiding Social Media Traps",
        "PRIVACY": "Keeping Secrets Safe",
        "INTERN": "Spotting Fake Jobs",
        "MALWARE": "Blocking Bad Downloads",
        "WIFI": "Safe Public Internet",
        "IDENTITY": "Avoiding Impostors",
        "AI_SECURITY": "Staying Safe with AI",
        "ENDPOINT": "Securing Your Devices",
        "SCADA": "Protecting Public Systems",
        "CLOUD": "Storing Files Online Safely"
    };

    const categoryDisplayName = friendlyCategoryNameMap[currentScenario.type] || currentScenario.type;

    if (isMissionComplete) {
        return (
            <div className="min-vh-100">
                {/* Navigation */}
                <nav className="navbar px-4 mb-4">
                    <Link to="/dashboard" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Dashboard</Link>
                    <span className="cyber-header h5 mb-0">Mission Complete!</span>
                    <span style={{ fontSize: '1.5rem' }}>🎉</span>
                </nav>

                <div className="container pb-5">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="card p-5 text-center animate-in position-relative" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)', borderColor: '#10b981' }}>
                                {/* Confetti celebration effect */}
                                {(settings.celebrations === undefined ? true : !!settings.celebrations) && (
                                    <div className="confetti-container">
                                        {[...Array(40)].map((_, idx) => {
                                            const delay = Math.random() * 0.5;
                                            const duration = 1.5 + Math.random() * 1.5;
                                            const left = Math.random() * 100;
                                            const size = 6 + Math.random() * 8;
                                            const colors = ['#10b981', '#3b82f6', '#7c3aed', '#f59e0b', '#f43f5e'];
                                            const color = colors[Math.floor(Math.random() * colors.length)];
                                            return (
                                                <div 
                                                    key={idx} 
                                                    className="confetti-particle" 
                                                    style={{
                                                        left: `${left}%`,
                                                        backgroundColor: color,
                                                        width: `${size}px`,
                                                        height: `${size}px`,
                                                        animationDelay: `${delay}s`,
                                                        animationDuration: `${duration}s`
                                                    }}
                                                />
                                            );
                                        })}
                                    </div>
                                )}
                                <span style={{ fontSize: '5rem', display: 'block' }} className="float-anim mb-3">🏆</span>
                                <h2 className="cyber-header text-success mb-2" style={{ fontSize: '2.5rem', textTransform: 'none' }}>Mission Complete!</h2>
                                <p className="text-secondary mb-4" style={{ fontSize: '1.1rem' }}>Excellent work! You have finished all 10 scenarios in this safety module.</p>
                                
                                <div className="p-4 rounded mb-4 text-center border border-success bg-success bg-opacity-10 mx-auto" style={{ maxWidth: '450px' }}>
                                    <h5 className="fw-bold text-white mb-2" style={{ fontSize: '1.25rem', color: 'var(--text-color) !important' }}>Rewards Unlocked</h5>
                                    <div className="d-flex justify-content-around my-3">
                                        <div>
                                            <span style={{ fontSize: '1.8rem' }}>🌟</span>
                                            <div className="fw-bold mt-1" style={{ color: 'var(--text-color) !important' }}>+1,000 XP</div>
                                            <small className="text-secondary">Completion Bonus</small>
                                        </div>
                                        <div className="border-start border-secondary opacity-25"></div>
                                        <div>
                                            <span style={{ fontSize: '1.8rem' }}>🔥</span>
                                            <div className="fw-bold mt-1" style={{ color: 'var(--text-color) !important' }}>3 Days</div>
                                            <small className="text-secondary">Active Streak</small>
                                        </div>
                                    </div>
                                    <div className="border-top border-secondary border-opacity-25 pt-3 mt-2">
                                        <span style={{ fontSize: '1.1rem' }} className="text-info fw-bold d-block">
                                            🎖️ {categoryDisplayName} Master
                                        </span>
                                        <small className="d-block text-secondary mt-1">Badge Trophy unlocked and added to your Badge Room!</small>
                                    </div>
                                </div>

                                <div className="d-flex gap-3 justify-content-center">
                                    <Link to="/dashboard" className="btn btn-outline-light px-4 py-2" onClick={() => playSound('click')}>Dashboard</Link>
                                    <Link to="/progress" className="btn btn-info px-4 py-2" onClick={() => playSound('click')}>My Badge Room</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-vh-100">
            {/* Navigation */}
            <nav className="navbar px-4 mb-4">
                <Link to="/missions" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Missions</Link>
                <span className="cyber-header h5 mb-0" id="nav-mission-title">{categoryDisplayName}</span>
                <button className="btn btn-sm btn-outline-info" onClick={() => { playSound('click'); setIsSettingsOpen(true); }}>Settings</button>
            </nav>

            <div className="container pb-5">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div id="game-container" className="card p-4 p-md-5 position-relative">
                            {(!showOptions && selectedOption && selectedOption.isCorrect && (settings.celebrations === undefined ? true : !!settings.celebrations)) && (
                                <div className="confetti-container">
                                    {[...Array(25)].map((_, idx) => {
                                        const delay = Math.random() * 0.4;
                                        const duration = 1.0 + Math.random() * 1.2;
                                        const left = Math.random() * 100;
                                        const size = 6 + Math.random() * 8;
                                        const colors = ['#10b981', '#3b82f6', '#7c3aed', '#f59e0b', '#f43f5e'];
                                        const color = colors[Math.floor(Math.random() * colors.length)];
                                        return (
                                            <div 
                                                key={idx} 
                                                className="confetti-particle" 
                                                style={{
                                                    left: `${left}%`,
                                                    backgroundColor: color,
                                                    width: `${size}px`,
                                                    height: `${size}px`,
                                                    animationDelay: `${delay}s`,
                                                    animationDuration: `${duration}s`
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            )}
                             <div className="d-flex justify-content-between mb-2 align-items-center">
                                <small className="text-info fw-bold" style={{ fontSize: '0.9rem' }}>
                                    Question {currentIndex + 1} of {filteredScenarios.length}
                                </small>
                                <div className="d-flex gap-3 align-items-center">
                                    {currentScenario.difficulty === 'Hard' && (
                                        <small id="timer-display" className="text-danger fw-bold" style={{ display: 'inline' }}>
                                            {isTimeUp ? "⏱️ Time's up!" : `⏱️ ${timeLeft}s`}
                                        </small>
                                    )}
                                    <span className="badge bg-success" style={{ fontSize: '0.8rem' }}>{xpEarned} XP Earned</span>
                                </div>
                            </div>
                            <div className="progress mb-4" style={{ height: '12px', background: 'var(--progress-trail)' }}>
                                <div id="progressBar" className="progress-bar bg-info" style={{ width: `${(currentIndex / filteredScenarios.length) * 100}%` }}></div>
                            </div>

                            <div className="text-center">
                                <div id="scenario-icon" style={{ fontSize: '4.5rem' }} className="float-anim">{currentScenario.icon}</div>
                                <h2 id="scenario-title" className="text-info my-3 cyber-header" style={{ fontSize: '1.6rem' }}>{currentScenario.title}</h2>
                                <p id="scenario-desc" className="mb-4 text-center border-start-0" style={{ paddingLeft: '0', fontSize: '1.25rem' }}>
                                    {currentScenario.desc}
                                </p>
                            </div>

                            {showOptions && (
                                <div 
                                    id="options-container" 
                                    className="d-grid gap-3"
                                    style={{ 
                                        pointerEvents: isTimeUp ? 'none' : 'auto', 
                                        opacity: isTimeUp ? 0.5 : 1 
                                    }}
                                >
                                    {currentScenario.options.map((opt, i) => (
                                        <button 
                                            key={i}
                                            onClick={() => handleOptionSelect(opt)} 
                                            className="btn btn-option animate-in"
                                        >
                                            <span className="opt-text">{opt.text}</span>
                                        </button>
                                    ))}
                                    {isTimeUp && (
                                        <div className="text-center mt-3">
                                            <p className="text-danger fw-bold">Oops! Time ran out. Let's try to learn this choice.</p>
                                            <button onClick={handleNext} className="btn btn-info px-5 py-3 fw-bold">Continue</button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {!showOptions && selectedOption && (
                                <div id="feedback-terminal" className="feedback-terminal animate-in">
                                    <h5 
                                        id="feedback-status" 
                                        className={`fw-bold mb-3 h4 ${selectedOption.isCorrect ? 'text-success' : 'text-danger'}`}
                                    >
                                        {selectedOption.isCorrect ? '🎉 Great job! You spotted a suspicious trick!' : "💡 Don't worry! Let's learn from this together."}
                                    </h5>
                                    
                                    {!selectedOption.isCorrect && correctOption && (
                                        <div id="correct-info" className="mb-3 rounded text-start">
                                            <strong className="h6">💡 Recommended safety choice:</strong> 
                                            <p id="correct-text" className="mt-1 mb-0 fw-bold">{correctOption.text}</p>
                                        </div>
                                    )}

                                    {/* FEATURE 5: Scenario Explanation Engine */}
                                    <div className="card p-3 mb-3 text-start" style={{
                                        borderColor: selectedOption.isCorrect ? 'var(--success-color)' : 'var(--danger-color)',
                                        background: selectedOption.isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(244, 63, 94, 0.05)'
                                    }}>
                                        <div className="d-flex align-items-center gap-2 mb-2">
                                            <span style={{ fontSize: '1.25rem' }}>🤖</span>
                                            <strong style={{ color: 'var(--text-color) !important' }}>
                                                {selectedOption.isCorrect ? 'AI Companion: Why it is safe' : 'AI Companion: Why it is unsafe'}
                                            </strong>
                                        </div>
                                        {explanationLoading ? (
                                            <div className="py-2 text-center">
                                                <div className="spinner-border spinner-border-sm text-info me-2" role="status"></div>
                                                <span className="small text-secondary">AI Companion is thinking...</span>
                                            </div>
                                        ) : (
                                            <>
                                                <p className="mb-2 animate-in" style={{ fontSize: '0.95rem', color: 'var(--text-color) !important', whiteSpace: 'pre-line' }}>
                                                    {aiExplanation ? aiExplanation.explanation : selectedOption.reason}
                                                </p>
                                                <div className="border-top border-secondary border-opacity-25 pt-2 mt-2">
                                                    <small className="text-info fw-bold">💡 Takeaway habit: </small>
                                                    <small className="text-secondary animate-in">{aiExplanation ? aiExplanation.lesson : selectedOption.lesson}</small>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    
                                    <div className="text-center mt-3">
                                        <p className="text-info small fw-bold mb-2">
                                            {selectedOption.isCorrect ? 'You earned +100 XP! 🌟' : 'Keep learning to earn more XP! 🌟'}
                                        </p>
                                        <button onClick={handleNext} className="btn btn-info w-100 fw-bold py-3">Acknowledge & Continue</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        </div>
    );
}
