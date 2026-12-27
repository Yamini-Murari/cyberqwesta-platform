import React from 'react';
import { useApp } from '../context/AppContext';

export default function SettingsPanel({ isOpen, onClose }) {
    const { settings, updateSettings, currentUser, logout, playSound } = useApp();

    const handleToggle = (key, val) => {
        updateSettings({ [key]: val });
    };

    const handleLogout = () => {
        logout();
        onClose();
        window.location.href = '/';
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="offcanvas offcanvas-end text-bg-dark show" style={{ visibility: 'visible', display: 'block' }} tabIndex="-1" aria-labelledby="settingsPanelLabel">
                <div className="offcanvas-header border-bottom border-secondary">
                    <h5 className="offcanvas-title cyber-header" id="settingsPanelLabel">Preferences</h5>
                    <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose}></button>
                </div>
                <div className="offcanvas-body">
                    {/* Display Preferences */}
                    <h6 className="text-secondary small fw-bold mb-3" style={{ letterSpacing: '0.5px' }}>Display Settings</h6>
                    <div className="form-check form-switch mb-3">
                        <input 
                            className="form-check-input" 
                            type="checkbox" 
                            role="switch" 
                            id="toggleFriendlyIcons" 
                            checked={!!settings.friendlyIcons}
                            onChange={(e) => handleToggle('friendlyIcons', e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="toggleFriendlyIcons">Friendly Icons</label>
                    </div>
                    <div className="form-check form-switch mb-3">
                        <input 
                            className="form-check-input" 
                            type="checkbox" 
                            role="switch" 
                            id="toggleHighContrast" 
                            checked={!!settings.highContrast}
                            onChange={(e) => handleToggle('highContrast', e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="toggleHighContrast">High Contrast</label>
                    </div>
                    <div className="form-check form-switch mb-3">
                        <input 
                            className="form-check-input" 
                            type="checkbox" 
                            role="switch" 
                            id="toggleTheme" 
                            checked={!!settings.lightTheme}
                            onChange={(e) => handleToggle('lightTheme', e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="toggleTheme">Light Mode</label>
                    </div>

                    <hr className="border-secondary my-3" />

                    {/* Reading & Accessibility Section */}
                    <h6 className="text-secondary small fw-bold mb-3" style={{ letterSpacing: '0.5px' }}>Reading & Accessibility</h6>
                    <div className="mb-4">
                        <label className="d-block mb-2 text-info fw-bold" style={{ fontSize: '0.85rem' }}>Text Size</label>
                        
                        <div className="form-check mb-2">
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="textSizeRadio" 
                                id="textSizeSmall" 
                                value="small"
                                checked={settings.textSize === 'small'}
                                onChange={() => handleToggle('textSize', 'small')}
                            />
                            <label className="form-check-label" htmlFor="textSizeSmall" style={{ cursor: 'pointer' }}>
                                <strong style={{ fontSize: '0.9rem' }}>Small</strong>
                                <small className="d-block text-secondary" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>
                                    Best for users who prefer more content on screen.
                                </small>
                            </label>
                        </div>
                        
                        <div className="form-check mb-2">
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="textSizeRadio" 
                                id="textSizeStandard" 
                                value="standard"
                                checked={settings.textSize === 'standard' || !settings.textSize}
                                onChange={() => handleToggle('textSize', 'standard')}
                            />
                            <label className="form-check-label" htmlFor="textSizeStandard" style={{ cursor: 'pointer' }}>
                                <strong style={{ fontSize: '0.9rem' }}>Standard (Default)</strong>
                                <small className="d-block text-secondary" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>
                                    Recommended for most users.
                                </small>
                            </label>
                        </div>
                        
                        <div className="form-check mb-2">
                            <input 
                                className="form-check-input" 
                                type="radio" 
                                name="textSizeRadio" 
                                id="textSizeLarge" 
                                value="large"
                                checked={settings.textSize === 'large'}
                                onChange={() => handleToggle('textSize', 'large')}
                            />
                            <label className="form-check-label" htmlFor="textSizeLarge" style={{ cursor: 'pointer' }}>
                                <strong style={{ fontSize: '0.9rem' }}>Large</strong>
                                <small className="d-block text-secondary" style={{ fontSize: '0.75rem', lineHeight: '1.2' }}>
                                    Easier reading for beginners and senior citizens.
                                </small>
                            </label>
                        </div>
                    </div>

                    <hr className="border-secondary my-3" />

                    {/* Experience Settings */}
                    <h6 className="text-secondary small fw-bold mb-3" style={{ letterSpacing: '0.5px' }}>Experience Settings</h6>
                    <div className="form-check form-switch mb-3">
                        <input 
                            className="form-check-input" 
                            type="checkbox" 
                            role="switch" 
                            id="toggleSounds" 
                            checked={settings.sounds === undefined ? true : !!settings.sounds}
                            onChange={(e) => handleToggle('sounds', e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="toggleSounds">Sound Effects</label>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="settingsVolume" className="form-label d-flex justify-content-between text-secondary small fw-bold" style={{ fontSize: '0.85rem' }}>
                            <span>Master Volume</span>
                            <span className="text-info">{settings.masterVolume !== undefined ? settings.masterVolume : 50}%</span>
                        </label>
                        <input 
                            type="range" 
                            className="form-range" 
                            id="settingsVolume" 
                            min="0" 
                            max="100" 
                            value={settings.masterVolume !== undefined ? settings.masterVolume : 50}
                            onChange={(e) => handleToggle('masterVolume', parseInt(e.target.value))}
                            onMouseUp={() => playSound('click')}
                            onTouchEnd={() => playSound('click')}
                        />
                    </div>

                    <div className="form-check form-switch mb-3">
                        <input 
                            className="form-check-input" 
                            type="checkbox" 
                            role="switch" 
                            id="toggleCelebrations" 
                            checked={settings.celebrations === undefined ? true : !!settings.celebrations}
                            onChange={(e) => handleToggle('celebrations', e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="toggleCelebrations">Celebration Animations</label>
                    </div>
                    {currentUser && (
                        <>
                            <hr className="border-secondary my-4" />
                            <div className="mb-3 text-start">
                                <label htmlFor="settingsApiKey" className="form-label text-info fw-bold mb-2">Gemini API Key (Optional)</label>
                                <input 
                                    type="password" 
                                    id="settingsApiKey" 
                                    className="form-control" 
                                    placeholder="Enter your API Key..." 
                                    value={settings.geminiApiKey || ''}
                                    onChange={(e) => handleToggle('geminiApiKey', e.target.value)}
                                    style={{ fontSize: '0.9rem' }}
                                />
                                <small className="text-secondary d-block mt-2" style={{ fontSize: '0.75rem', lineHeight: '1.3' }}>
                                    Allows real AI analysis for scam checks, Cyber Buddy mentor, explanations, and learning insights.
                                </small>
                            </div>
                            <hr className="border-secondary my-4" />
                            <button onClick={handleLogout} className="btn btn-outline-danger w-100 fw-bold">Logout Session</button>
                        </>
                    )}
                    <p className="small text-secondary mt-3">Preferences are saved on this device.</p>
                </div>
            </div>
            <div className="offcanvas-backdrop fade show" onClick={onClose}></div>
        </>
    );
}
