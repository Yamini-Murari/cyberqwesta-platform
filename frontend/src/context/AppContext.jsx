import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import clickWav from '../assets/sounds/click.wav';
import typingWav from '../assets/sounds/typing.wav';
import correctWav from '../assets/sounds/correct.wav';
import wrongWav from '../assets/sounds/wrong.wav';
import badgeWav from '../assets/sounds/badge.wav';
import levelupWav from '../assets/sounds/levelup.wav';
import achievementWav from '../assets/sounds/achievement.wav';
import streakWav from '../assets/sounds/streak.wav';

const AppContext = createContext();

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Pre-defined sounds using local physical WAV assets
const soundUrls = {
    click: clickWav,
    typing: typingWav,
    correct: correctWav,
    wrong: wrongWav,
    error: wrongWav, // map error to wrong.wav
    badge: badgeWav,
    levelup: levelupWav,
    achievement: achievementWav,
    streak: streakWav,
    acknowledge: clickWav
};

export const AppProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('currentUser')) || null;
        } catch (_) {
            return null;
        }
    });

    const [settings, setSettings] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('uiSettings')) || {
                textSize: 'standard',
                largeText: false,
                friendlyIcons: false,
                highContrast: false,
                lightTheme: false,
                sounds: true,
                celebrations: true,
                masterVolume: 50,
                geminiApiKey: ''
            };
        } catch (_) {
            return {
                textSize: 'standard',
                largeText: false,
                friendlyIcons: false,
                highContrast: false,
                lightTheme: false,
                sounds: true,
                celebrations: true,
                masterVolume: 50,
                geminiApiKey: ''
            };
        }
    });

    const audioCtxRef = useRef(null);
    const audioElementsRef = useRef({});
    const currentAudioRef = useRef(null);

    // Apply settings changes to body class list
    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove('text-size-small', 'text-size-standard', 'text-size-large');
        if (settings.textSize === 'small') {
            html.classList.add('text-size-small');
        } else if (settings.textSize === 'large') {
            html.classList.add('text-size-large');
        } else {
            html.classList.add('text-size-standard');
        }

        document.body.classList.toggle('large-text', settings.textSize === 'large');
        document.body.classList.toggle('friendly-icons', !!settings.friendlyIcons);
        document.body.classList.toggle('high-contrast', !!settings.highContrast);
        document.body.classList.toggle('light-theme', !!settings.lightTheme);
    }, [settings]);

    const initAudio = () => {
        if (!audioCtxRef.current) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                audioCtxRef.current = new AudioContextClass();
            }
        }
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
            audioCtxRef.current.resume();
        }
    };

    const playCyberBeep = (freq, type, duration, volume = 0.1) => {
        try {
            initAudio();
            if (!audioCtxRef.current) return;

            const osc = audioCtxRef.current.createOscillator();
            const gain = audioCtxRef.current.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);

            const volumeFactor = (settings.masterVolume !== undefined ? settings.masterVolume : 50) / 100;
            const targetVolume = volume * volumeFactor;

            gain.gain.setValueAtTime(0.0001, audioCtxRef.current.currentTime);
            gain.gain.exponentialRampToValueAtTime(targetVolume, audioCtxRef.current.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + duration);

            osc.connect(gain);
            gain.connect(audioCtxRef.current.destination);
            osc.start();
            osc.stop(audioCtxRef.current.currentTime + duration + 0.05);
        } catch (e) {
            console.error("CyberBeep failed", e);
        }
    };

    const playSynthSound = (name) => {
        const enabled = settings.sounds === undefined ? true : !!settings.sounds;
        if (!enabled) return;

        try {
            initAudio();
            const ctx = audioCtxRef.current;
            if (!ctx) return;

            // Stop any current oscillator/gain chain to prevent overlaps
            if (currentAudioRef.current && Array.isArray(currentAudioRef.current)) {
                currentAudioRef.current.forEach(node => {
                    try { node.stop(); } catch (_) {}
                });
                currentAudioRef.current = null;
            }

            const activeNodes = [];
            currentAudioRef.current = activeNodes;

            const now = ctx.currentTime;

            // Soft tone player helper
            const playTone = (freq, type, startTime, duration, startVol, endVol = 0.0001) => {
                try {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    
                    osc.type = type;
                    osc.frequency.setValueAtTime(freq, startTime);
                    
                    const volumeFactor = (settings.masterVolume !== undefined ? settings.masterVolume : 50) / 100;
                    const scaledStartVol = startVol * volumeFactor;
                    const scaledEndVol = endVol * volumeFactor;

                    gain.gain.setValueAtTime(scaledStartVol, startTime);
                    gain.gain.exponentialRampToValueAtTime(scaledEndVol, startTime + duration);
                    
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    
                    osc.start(startTime);
                    osc.stop(startTime + duration + 0.05);
                    
                    activeNodes.push(osc);
                } catch (_) {}
            };

            switch (name) {
                case 'click':
                    // Gentle modern UI click: very short sine wave at 800Hz with low volume
                    playTone(800, 'sine', now, 0.04, 0.08);
                    break;
                case 'typing':
                    // Short soft click
                    playTone(800, 'sine', now, 0.02, 0.03);
                    break;
                case 'correct':
                    // Duolingo-style rising major arpeggio: C5 -> E5 -> G5 -> C6
                    playTone(523.25, 'sine', now, 0.25, 0.18);
                    playTone(659.25, 'sine', now + 0.08, 0.25, 0.18);
                    playTone(783.99, 'sine', now + 0.16, 0.25, 0.18);
                    playTone(1046.50, 'sine', now + 0.24, 0.30, 0.22);
                    break;
                case 'wrong':
                case 'error':
                    // Soft pop: descending freq (140Hz to 70Hz)
                    {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'triangle';
                        osc.frequency.setValueAtTime(140, now);
                        osc.frequency.exponentialRampToValueAtTime(70, now + 0.18);
                        
                        const volumeFactor = (settings.masterVolume !== undefined ? settings.masterVolume : 50) / 100;
                        gain.gain.setValueAtTime(0.20 * volumeFactor, now);
                        gain.gain.exponentialRampToValueAtTime(0.0001 * volumeFactor, now + 0.18);
                        
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now);
                        osc.stop(now + 0.23);
                        activeNodes.push(osc);
                    }
                    break;
                case 'levelup':
                    // Rising arpeggio: C4 -> E4 -> G4 -> C5 -> E5 -> G5 -> C6
                    playTone(261.63, 'sine', now, 0.18, 0.12);
                    playTone(329.63, 'sine', now + 0.07, 0.18, 0.12);
                    playTone(392.00, 'sine', now + 0.14, 0.18, 0.12);
                    playTone(523.25, 'sine', now + 0.21, 0.18, 0.12);
                    playTone(659.25, 'sine', now + 0.28, 0.18, 0.12);
                    playTone(783.99, 'sine', now + 0.35, 0.18, 0.12);
                    playTone(1046.50, 'sine', now + 0.42, 0.22, 0.18);
                    break;
                case 'badge':
                    // Sparkling high double chime
                    playTone(659.25, 'sine', now, 0.20, 0.12); // E5
                    playTone(987.77, 'sine', now, 0.20, 0.12); // B5
                    playTone(830.61, 'sine', now + 0.12, 0.30, 0.15); // G#5
                    playTone(1318.51, 'sine', now + 0.12, 0.30, 0.15); // E6
                    break;
                case 'achievement':
                    // Warm chord strum (strummed C Major 7 chord)
                    playTone(261.63, 'sine', now, 0.40, 0.10); // C4
                    playTone(392.00, 'sine', now + 0.05, 0.40, 0.10); // G4
                    playTone(523.25, 'sine', now + 0.10, 0.40, 0.10); // C5
                    playTone(659.25, 'sine', now + 0.15, 0.40, 0.10); // E5
                    playTone(987.77, 'sine', now + 0.20, 0.50, 0.15); // B5
                    break;
                case 'streak':
                    // Cheerful slide G4 -> C6
                    {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.type = 'sine';
                        osc.frequency.setValueAtTime(392.00, now);
                        osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.3);
                        
                        const volumeFactor = (settings.masterVolume !== undefined ? settings.masterVolume : 50) / 100;
                        gain.gain.setValueAtTime(0.15 * volumeFactor, now);
                        gain.gain.exponentialRampToValueAtTime(0.0001 * volumeFactor, now + 0.3);
                        
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.start(now);
                        osc.stop(now + 0.35);
                        activeNodes.push(osc);
                    }
                    break;
                default:
                    playTone(440, 'sine', now, 0.1, 0.1);
                    break;
            }
        } catch (e) {
            console.error("Synthesizer playSound failed:", e);
        }
    };

    const playSound = (name) => {
        playSynthSound(name);
    };

    // User session lifecycle actions
    const login = async (email, password) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (!response.ok) {
            const errorMsg = await response.text();
            throw new Error(errorMsg || "ACCESS DENIED");
        }

        const user = await response.json();
        localStorage.setItem('currentUser', JSON.stringify(user));
        setCurrentUser(user);

        // Load settings from backend if available
        if (user.settings && Object.keys(user.settings).length > 0) {
            const backendSettings = {
                textSize: user.settings.textSize || "standard",
                largeText: user.settings.largeText === "true",
                friendlyIcons: user.settings.friendlyIcons === "true",
                highContrast: user.settings.highContrast === "true",
                lightTheme: user.settings.lightTheme === "true",
                sounds: user.settings.sounds === "true",
                masterVolume: user.settings.masterVolume ? parseInt(user.settings.masterVolume) : 50,
                geminiApiKey: user.settings.geminiApiKey || ""
            };
            saveSettingsLocal(backendSettings);
        }
        return user;
    };

    const signup = async (email, username, password) => {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, username, password })
        });

        if (!response.ok) {
            const errorMsg = await response.text();
            throw new Error(errorMsg || "SIGNUP FAILED");
        }
        return await response.json();
    };

    const logout = () => {
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
    };

    const saveSettingsLocal = (newSettings) => {
        localStorage.setItem('uiSettings', JSON.stringify(newSettings));
        setSettings(newSettings);
    };

    const updateSettings = async (changedSettings) => {
        const updated = { ...settings, ...changedSettings };
        saveSettingsLocal(updated);

        if (currentUser && currentUser.email) {
            try {
                const response = await fetch(`${API_BASE_URL}/progress/settings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: currentUser.email,
                        settings: {
                            textSize: updated.textSize || "standard",
                            largeText: updated.largeText ? "true" : "false",
                            friendlyIcons: updated.friendlyIcons ? "true" : "false",
                            highContrast: updated.highContrast ? "true" : "false",
                            lightTheme: updated.lightTheme ? "true" : "false",
                            sounds: updated.sounds ? "true" : "false",
                            masterVolume: String(updated.masterVolume !== undefined ? updated.masterVolume : 50),
                            geminiApiKey: updated.geminiApiKey || ""
                        }
                    })
                });
                if (response.ok) {
                    const freshUser = await response.json();
                    localStorage.setItem('currentUser', JSON.stringify(freshUser));
                    setCurrentUser(freshUser);
                }
            } catch (err) {
                console.error("Error saving settings to backend:", err);
            }
        }
    };

    const updateProfile = async (username, password) => {
        if (!currentUser) return;
        const response = await fetch(`${API_BASE_URL}/auth/update-profile`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: currentUser.email,
                username,
                password
            })
        });

        if (!response.ok) {
            const errorMsg = await response.text();
            throw new Error(errorMsg || "Update failed");
        }

        const updatedUser = await response.json();
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    const updateProgress = async (missionType, scoreIncrease, isCompleted) => {
        if (!currentUser) return;

        const oldScore = currentUser.score || 0;
        const oldLevel = 1 + Math.floor(oldScore / 1000);
        const wasCompleted = currentUser.completedMissionsList?.includes(missionType);

        const response = await fetch(`${API_BASE_URL}/progress/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: currentUser.email,
                missionType,
                scoreIncrease,
                isCompleted
            })
        });

        if (!response.ok) {
            throw new Error("FAILED TO UPDATE PROGRESS");
        }

        const updatedUser = await response.json();
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);

        // Check for gamification sound events
        const newScore = updatedUser.score || 0;
        const newLevel = 1 + Math.floor(newScore / 1000);

        if (newLevel > oldLevel) {
            playSound('levelup');
        } else if (isCompleted && !wasCompleted) {
            playSound('badge');
        } else if (
            (oldScore < 500 && newScore >= 500) ||
            (oldScore < 1500 && newScore >= 1500) ||
            (oldScore < 3000 && newScore >= 3000)
        ) {
            playSound('achievement');
        }

        return updatedUser;
    };

    const savePartialProgress = async (partialProgress) => {
        if (!currentUser) return;
        const response = await fetch(`${API_BASE_URL}/progress/partial`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: currentUser.email,
                partialProgress
            })
        });

        if (!response.ok) {
            throw new Error("FAILED TO SAVE PARTIAL PROGRESS");
        }

        const updatedUser = await response.json();
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    const fetchFreshUser = async () => {
        if (!currentUser) return null;
        try {
            const response = await fetch(`${API_BASE_URL}/progress/${encodeURIComponent(currentUser.email)}`);
            if (response.ok) {
                const freshUser = await response.json();
                localStorage.setItem('currentUser', JSON.stringify(freshUser));
                setCurrentUser(freshUser);
                return freshUser;
            }
        } catch (e) {
            console.error("Could not fetch fresh user data", e);
        }
        return currentUser;
    };

    const checkScamMessage = async (message) => {
        const response = await fetch(`${API_BASE_URL}/ai/check-message`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, email: currentUser?.email })
        });
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || "Failed to analyze message");
        }
        return await response.json();
    };

    const chatWithBuddy = async (message) => {
        const response = await fetch(`${API_BASE_URL}/ai/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, email: currentUser?.email })
        });
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || "Failed to send chat message");
        }
        return await response.json();
    };

    const fetchAiInsights = async (email) => {
        const response = await fetch(`${API_BASE_URL}/ai/insights/${encodeURIComponent(email)}`);
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || "Failed to fetch AI insights");
        }
        return await response.json();
    };

    const explainScenario = async (title, desc, selectedOption, isCorrect, category, defaultReason, defaultLesson) => {
        const response = await fetch(`${API_BASE_URL}/ai/explain-scenario`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title,
                desc,
                selectedOption,
                isCorrect,
                category,
                defaultReason,
                defaultLesson,
                email: currentUser?.email
            })
        });
        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || "Failed to explain scenario");
        }
        return await response.json();
    };

    const reportMistake = async (missionType) => {
        if (!currentUser) return;
        const response = await fetch(`${API_BASE_URL}/progress/report-mistake`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: currentUser.email,
                missionType
            })
        });
        if (!response.ok) {
            console.error("Failed to report mistake to backend");
            return;
        }
        const updatedUser = await response.json();
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    // Attach interaction events to kick off Web Audio Context
    useEffect(() => {
        const handleInteraction = () => {
            initAudio();
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('keydown', handleInteraction);
        };
        window.addEventListener('click', handleInteraction);
        window.addEventListener('keydown', handleInteraction);
        return () => {
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('keydown', handleInteraction);
        };
    }, []);

    return (
        <AppContext.Provider value={{
            currentUser,
            settings,
            login,
            signup,
            logout,
            updateSettings,
            updateProfile,
            updateProgress,
            savePartialProgress,
            fetchFreshUser,
            playSound,
            playCyberBeep,
            checkScamMessage,
            chatWithBuddy,
            fetchAiInsights,
            explainScenario,
            reportMistake,
            API_BASE_URL
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
