import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const sampleMessages = {
    "Bank Alert": {
        type: "SMS",
        text: "URGENT: Your bank account will be suspended within 24 hours due to suspicious transactions. Verify immediately at http://secure-bank-login.net."
    },
    "Prize Winner": {
        type: "Social Media",
        text: "CONGRATULATIONS! You have won a cash reward of Rs. 1,00,000 from G-Pay. Scan this QR code or click http://bit.ly/gpay-reward to claim now!"
    },
    "Delivery Update": {
        type: "WhatsApp",
        text: "Dear customer, your courier delivery has been put on hold due to incorrect address information. Please update it at http://courier-post-delivery.xyz/tracking."
    },
    "Job Offer": {
        type: "Job Offer",
        text: "Work from home! Earn Rs. 3,000 per day by just liking YouTube videos. No experience required. WhatsApp us now or pay Rs. 350 processing fee at http://fakejobs-hiring.in."
    },
    "OTP Request": {
        type: "SMS",
        text: "Hi, I am customer care from your mobile operator. We are updating your network system. Please read out the 6-digit OTP code sent to your phone to avoid disconnection."
    }
};

export default function CheckMessage() {
    const { checkScamMessage, playSound } = useApp();
    const [messageText, setMessageText] = useState('');
    const [selectedType, setSelectedType] = useState('SMS');
    const [loading, setLoading] = useState(false);
    const [scanStep, setScanStep] = useState(0);
    const [result, setResult] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        document.title = "CyberQwesta | Check a Message";
    }, []);

    // Multi-stage scan loader animation cycle
    useEffect(() => {
        let interval;
        if (loading) {
            setScanStep(0);
            interval = setInterval(() => {
                setScanStep(prev => (prev + 1) % 3);
            }, 1200);
        } else {
            setScanStep(0);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [loading]);

    const scanSteps = [
        { icon: "🤖", text: "AI is checking your message..." },
        { icon: "🔍", text: "Looking for warning signs..." },
        { icon: "🛡️", text: "Reviewing links and requests..." }
    ];

    const handleAnalyze = async (e) => {
        if (e) e.preventDefault();
        if (!messageText.trim()) return;

        playSound('click');
        setLoading(true);
        setErrorMsg('');
        setResult(null);

        try {
            // Append type details into scan requests for better contextual accuracy
            const contextText = `[Received via: ${selectedType}] ${messageText}`;
            const data = await checkScamMessage(contextText);
            setResult(data);
            if (data.status === 'Safe') {
                playSound('correct');
            } else if (data.status === 'Be Careful') {
                playSound('click');
            } else {
                playSound('error');
            }
        } catch (err) {
            playSound('error');
            setErrorMsg(err.message || 'An error occurred while analyzing the message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectSample = (name) => {
        playSound('click');
        const sample = sampleMessages[name];
        if (sample) {
            setMessageText(sample.text);
            setSelectedType(sample.type);
            setResult(null);
            setErrorMsg('');
        }
    };

    const handleLoadSample = () => {
        playSound('click');
        const keys = Object.keys(sampleMessages);
        const randomKey = keys[Math.floor(Math.random() * keys.length)];
        const sample = sampleMessages[randomKey];
        if (sample) {
            setMessageText(sample.text);
            setSelectedType(sample.type);
            setResult(null);
            setErrorMsg('');
        }
    };

    const handleClear = () => {
        playSound('click');
        setMessageText('');
        setResult(null);
        setErrorMsg('');
    };

    return (
        <div className="min-vh-100 pb-5">
            {/* Header Navigation */}
            <nav className="navbar navbar-dark border-bottom border-info px-4 mb-4">
                <Link to="/dashboard" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Dashboard</Link>
                <span className="cyber-header h5 mb-0" style={{ textTransform: 'none' }}>AI scam message checker</span>
                <span style={{ fontSize: '1.5rem' }}>🔍</span>
            </nav>

            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 animate-in">
                        {/* Control panel card */}
                        <div className="card p-4 mb-4">
                            <h2 className="cyber-header mb-3" style={{ fontSize: '1.8rem', textTransform: 'none' }}>Check a Message</h2>
                            <p className="text-secondary mb-4">
                                Received a suspicious SMS, email, WhatsApp forward, or job offer? Paste the text below, and our safety assistant will scan it for warning signs.
                            </p>

                            <form onSubmit={handleAnalyze}>
                                {/* Type Selector */}
                                <div className="mb-3 text-start">
                                    <label className="fw-bold mb-2">Message Received Via:</label>
                                    <div className="d-flex gap-2 flex-wrap">
                                        {[
                                            { key: "SMS", icon: "💬", label: "SMS" },
                                            { key: "Email", icon: "📧", label: "Email" },
                                            { key: "WhatsApp", icon: "🟢", label: "WhatsApp" },
                                            { key: "Social Media", icon: "📱", label: "Social Media" },
                                            { key: "Job Offer", icon: "💼", label: "Job Offer" }
                                        ].map((t) => (
                                            <button
                                                key={t.key}
                                                type="button"
                                                className={`btn btn-sm py-2 px-3 fw-semibold ${
                                                    selectedType === t.key 
                                                        ? 'btn-info text-white' 
                                                        : 'btn-outline-light text-secondary border-secondary border-opacity-25'
                                                }`}
                                                style={{ borderRadius: '20px' }}
                                                onClick={() => { playSound('click'); setSelectedType(t.key); }}
                                                disabled={loading}
                                            >
                                                <span className="me-1">{t.icon}</span> {t.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Examples Chips */}
                                <div className="mb-3 text-start">
                                    <small className="text-secondary fw-bold d-block mb-2">Example messages to test:</small>
                                    <div className="d-flex gap-2 overflow-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                                        {Object.keys(sampleMessages).map((name) => (
                                            <button
                                                key={name}
                                                type="button"
                                                className="btn btn-sm btn-outline-light text-secondary text-nowrap py-1 px-3 border-secondary border-opacity-25"
                                                style={{ borderRadius: '16px', fontSize: '0.85rem' }}
                                                onClick={() => handleSelectSample(name)}
                                                disabled={loading}
                                            >
                                                💡 {name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Input Textarea */}
                                <div className="mb-4 position-relative">
                                    <div className="d-flex justify-content-between mb-2">
                                        <label htmlFor="scamText" className="fw-bold mb-0">Paste Message Content</label>
                                        <small className="text-secondary fw-bold">
                                            {messageText.length} / 1000 Characters
                                        </small>
                                    </div>
                                    <textarea
                                        id="scamText"
                                        className={`form-control ${loading ? 'opacity-25' : ''}`}
                                        rows="6"
                                        placeholder="Example: 'Congratulations! You won Rs. 50,000 cash reward. Click this link http://bit.ly/fake to claim immediately...'"
                                        value={messageText}
                                        onChange={(e) => setMessageText(e.target.value.substring(0, 1000))}
                                        required
                                        disabled={loading}
                                        style={{ fontSize: '1.05rem', resize: 'vertical' }}
                                    />
                                    {loading && (
                                        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center rounded-3 bg-dark bg-opacity-75 animate-in" style={{ zIndex: 5 }}>
                                            <div className="spinner-grow text-info mb-3" style={{ width: '3.5rem', height: '3.5rem' }} role="status">
                                                <span className="visually-hidden">Scanning...</span>
                                            </div>
                                            <span className="fw-bold text-info fs-5 d-flex align-items-center gap-2">
                                                <span>{scanSteps[scanStep].icon}</span>
                                                {scanSteps[scanStep].text}
                                            </span>
                                            <small className="text-secondary mt-1 px-3 text-center" style={{ fontSize: '0.85rem' }}>Our AI helper is analyzing vocabulary patterns...</small>
                                        </div>
                                    )}
                                </div>

                                {/* Buttons Action Layout */}
                                <div className="d-flex gap-3 flex-wrap">
                                    <button 
                                        type="submit" 
                                        className="btn btn-info px-4 py-3 fw-bold flex-grow-1" 
                                        disabled={loading || !messageText.trim()}
                                        style={{ minWidth: '180px' }}
                                    >
                                        Scan Message
                                    </button>
                                    <button 
                                        type="button" 
                                        className="btn btn-outline-info px-4 py-3 fw-bold" 
                                        onClick={handleLoadSample}
                                        disabled={loading}
                                    >
                                        Try a Sample
                                    </button>
                                    <button 
                                        type="button" 
                                        className="btn btn-outline-light px-4 py-3 fw-bold" 
                                        onClick={handleClear}
                                        disabled={loading || !messageText}
                                    >
                                        Clear
                                    </button>
                                </div>
                            </form>
                        </div>

                        {errorMsg && (
                            <div className="alert alert-danger border-danger bg-dark text-danger p-3 rounded mb-4" role="alert">
                                <strong>Error:</strong> {errorMsg}
                            </div>
                        )}

                        {/* Empty State placeholder */}
                        {!result && !loading && !errorMsg && (
                            <div className="card p-5 text-center animate-in" style={{
                                background: 'var(--input-bg)',
                                border: '2px dashed var(--card-border-hover)',
                                borderRadius: '24px'
                            }}>
                                <div className="display-4 mb-3 float-anim" style={{ fontSize: '3.5rem' }}>🛡️✨</div>
                                <h4 className="fw-bold mb-2 text-info">Ready to Scan</h4>
                                <p className="text-secondary mb-0 mx-auto" style={{ maxWidth: '420px', fontSize: '0.95rem' }}>
                                    Paste a message or email, select where you received it, and click "Scan Message" to see if it is safe.
                                </p>
                            </div>
                        )}

                        {/* Result Display */}
                        {result && !loading && (
                            <div className="card p-4 animate-in" style={{
                                border: result.status === 'Safe' ? '2px solid #10b981' : 
                                       result.status === 'Be Careful' ? '2px solid #f59e0b' : '2px solid #f43f5e',
                                background: result.status === 'Safe' ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, var(--result-bg-end) 100%)' :
                                            result.status === 'Be Careful' ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, var(--result-bg-end) 100%)' :
                                            'linear-gradient(135deg, rgba(244, 63, 94, 0.12) 0%, var(--result-bg-end) 100%)',
                                boxShadow: result.status === 'Safe' ? '0 10px 30px rgba(16, 185, 129, 0.15)' :
                                           result.status === 'Be Careful' ? '0 10px 30px rgba(245, 158, 11, 0.15)' :
                                           '0 10px 30px rgba(244, 63, 94, 0.15)'
                            }}>
                                <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary border-opacity-25 pb-3">
                                    <div className="d-flex align-items-center">
                                        <span className="me-3" style={{ fontSize: '2.5rem' }}>
                                            {result.status === 'Safe' ? '✅' : result.status === 'Be Careful' ? '⚠️' : '🚨'}
                                        </span>
                                        <div>
                                            <small className="text-secondary text-uppercase fw-bold" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>Analysis Status</small>
                                            <h4 className={`fw-bold mb-0 ${
                                                result.status === 'Safe' ? 'text-success' : 
                                                result.status === 'Be Careful' ? 'text-warning' : 'text-danger'
                                            }`} style={{ fontSize: '1.5rem' }}>
                                                {result.status}
                                            </h4>
                                        </div>
                                    </div>
                                    <span className="badge bg-dark border border-secondary text-secondary" style={{ fontSize: '0.8rem' }}>AI Scan Complete</span>
                                </div>

                                <div className="mb-4">
                                    <h5 className="fw-bold mb-2" style={{ color: 'var(--text-color)' }}>What this means:</h5>
                                    <p className="lead" style={{ fontSize: '1.1rem', lineHeight: '1.5', color: 'var(--text-color)' }}>{result.explanation}</p>
                                </div>

                                {result.warningSigns && result.warningSigns.length > 0 && (
                                    <div className="mb-4 p-3 rounded border border-opacity-25" style={{
                                        backgroundColor: 'var(--warning-signs-bg)',
                                        borderColor: 'var(--warning-signs-border)'
                                    }}>
                                        <h6 className="fw-bold text-warning mb-2">⚠️ Warning Signs Found:</h6>
                                        <ul className="mb-0 ps-3">
                                            {result.warningSigns.map((sign, idx) => (
                                                <li key={idx} className="mb-1" style={{ fontSize: '0.95rem', color: 'var(--text-color)' }}>{sign}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                <div className="p-3 rounded border" style={{
                                    borderColor: result.status === 'Safe' ? '#10b981' : 
                                                 result.status === 'Be Careful' ? '#f59e0b' : '#f43f5e',
                                    background: result.status === 'Safe' ? 'rgba(16, 185, 129, 0.05)' :
                                                result.status === 'Be Careful' ? 'rgba(245, 158, 11, 0.05)' :
                                                'rgba(244, 63, 94, 0.05)'
                                }}>
                                    <h6 className="fw-bold mb-2" style={{ color: 'var(--text-color)' }}>💡 Recommended Safety Steps:</h6>
                                    <p className="mb-0 fw-bold" style={{ color: 'var(--text-color)' }}>{result.recommendedAction}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
