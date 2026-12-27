import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function CyberBuddy() {
    const { chatWithBuddy, playSound } = useApp();
    const [messages, setMessages] = useState([
        {
            sender: 'buddy',
            text: "Hello! I am your Cyber Buddy 🧙‍♂️. I am here to help you learn online safety in a simple way. You can type a question, or click one of the suggestion buttons below!",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef(null);

    useEffect(() => {
        document.title = "CyberQwesta | Chat with Cyber Buddy";
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const handleSendMessage = async (textToSend) => {
        const query = textToSend.trim();
        if (!query) return;

        playSound('click');
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        // Add User Message
        setMessages(prev => [...prev, {
            sender: 'user',
            text: query,
            time: timestamp
        }]);

        if (textToSend === inputText) {
            setInputText('');
        }

        setLoading(true);

        try {
            // Typing delay simulation to make chat feel natural
            await new Promise(resolve => setTimeout(resolve, 800));
            const data = await chatWithBuddy(query);
            
            playSound('correct');
            setMessages(prev => [...prev, {
                sender: 'buddy',
                text: data.response,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        } catch (err) {
            playSound('error');
            setMessages(prev => [...prev, {
                sender: 'buddy',
                text: "Oops, my neural link failed. Let me try that again! Please ask your question once more.",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        handleSendMessage(inputText);
    };

    const suggestions = [
        "How can I create a strong password?",
        "What should I do if I clicked a suspicious link?",
        "How do I stay safe while shopping online?",
        "Is it safe to share my phone OTP code?",
        "What is a bank impostor phone call?"
    ];

    return (
        <div className="min-vh-100 d-flex flex-column" style={{ background: 'var(--bg-color)' }}>
            {/* Navigation Header */}
            <nav className="navbar navbar-dark border-bottom border-info px-4">
                <Link to="/dashboard" className="btn btn-sm btn-outline-light" onClick={() => playSound('click')}>Back to Dashboard</Link>
                <span className="cyber-header h5 mb-0" style={{ textTransform: 'none' }}>Chat with Cyber Buddy</span>
                <span style={{ fontSize: '1.5rem' }}>🧙‍♂️</span>
            </nav>

            {/* Chat Body Container */}
            <div className="container flex-grow-1 d-flex flex-column my-4" style={{ maxHeight: 'calc(100vh - 140px)' }}>
                <div className="row justify-content-center flex-grow-1 g-3">
                    {/* Chat Area */}
                    <div className="col-lg-8 d-flex flex-column h-100">
                        <div className="card p-3 d-flex flex-column flex-grow-1 mb-3" style={{ overflow: 'hidden', minHeight: '350px', backgroundColor: 'var(--buddy-chat-bg)' }}>
                            
                            {/* Messages List Area */}
                            <div className="flex-grow-1 overflow-auto pe-2 mb-3 d-flex flex-column gap-3" style={{ scrollbarWidth: 'thin' }}>
                                {messages.map((msg, idx) => (
                                    <div 
                                        key={idx} 
                                        className={`d-flex ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'} animate-in`}
                                    >
                                        <div className="d-flex align-items-start gap-2" style={{ maxWidth: '75%' }}>
                                            {msg.sender === 'buddy' && (
                                                <div className="rounded-circle d-flex align-items-center justify-content-center bg-info text-dark shadow-sm" style={{ width: '36px', height: '36px', minWidth: '36px', fontSize: '1.2rem' }}>
                                                    🧙‍♂️
                                                </div>
                                            )}
                                            <div className="p-3 rounded-3 shadow-sm border" style={{
                                                backgroundColor: msg.sender === 'user' ? 'var(--accent-color)' : 'var(--buddy-bubble-bg)',
                                                borderColor: msg.sender === 'user' ? 'var(--accent-color)' : 'var(--buddy-bubble-border)',
                                                color: 'var(--text-color)',
                                                borderRadius: msg.sender === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px'
                                            }}>
                                                <p className="mb-1" style={{ fontSize: '1.02rem', whiteSpace: 'pre-line', lineHeight: '1.45' }}>{msg.text}</p>
                                                <small className="text-secondary d-block text-end" style={{ fontSize: '0.75rem', opacity: 0.8 }}>{msg.time}</small>
                                            </div>
                                            {msg.sender === 'user' && (
                                                <div className="rounded-circle d-flex align-items-center justify-content-center bg-secondary text-white shadow-sm" style={{ width: '36px', height: '36px', minWidth: '36px', fontSize: '1.1rem', background: 'linear-gradient(135deg, var(--accent-secondary) 0%, var(--accent-color) 100%)' }}>
                                                    👤
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}

                                {loading && (
                                    <div className="d-flex justify-content-start animate-in">
                                        <div className="d-flex align-items-start gap-2">
                                            <div className="rounded-circle d-flex align-items-center justify-content-center bg-info text-dark" style={{ width: '36px', height: '36px', fontSize: '1.2rem' }}>
                                                🧙‍♂️
                                            </div>
                                            <div className="p-3 rounded-3 border" style={{
                                                borderRadius: '20px 20px 20px 4px',
                                                backgroundColor: 'var(--buddy-bubble-bg)',
                                                borderColor: 'var(--buddy-bubble-border)'
                                            }}>
                                                <div className="d-flex align-items-center gap-1">
                                                    <span className="spinner-grow spinner-grow-sm text-info" role="status"></span>
                                                    <span className="spinner-grow spinner-grow-sm text-info" style={{ animationDelay: '0.2s' }} role="status"></span>
                                                    <span className="spinner-grow spinner-grow-sm text-info" style={{ animationDelay: '0.4s' }} role="status"></span>
                                                    <span className="small text-secondary ms-1">Buddy is typing...</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>

                            {/* Chat Suggestions Carousel/Grid */}
                            <div className="border-top border-secondary border-opacity-25 pt-3">
                                <small className="text-secondary fw-bold mb-2 d-block">Suggested safety topics to ask:</small>
                                <div className="d-flex gap-2 overflow-auto pb-2 flex-wrap" style={{ scrollbarWidth: 'none' }}>
                                    {suggestions.map((sug, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => handleSendMessage(sug)} 
                                            disabled={loading}
                                            className="btn btn-outline-info btn-sm text-start py-2 px-3 fw-normal"
                                            style={{ borderRadius: '20px', fontSize: '0.85rem' }}
                                        >
                                            {sug}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Input Form */}
                        <form onSubmit={handleFormSubmit} className="d-flex gap-2 mb-2">
                            <input
                                type="text"
                                className="form-control py-3 px-4 border-secondary"
                                placeholder="Type your safety question here..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                disabled={loading}
                                style={{ borderRadius: '16px', fontSize: '1.05rem' }}
                                maxLength={250}
                            />
                            <button 
                                type="submit" 
                                className="btn btn-info px-4 py-3 fw-bold" 
                                disabled={loading || !inputText.trim()}
                                style={{ borderRadius: '16px', minWidth: '100px' }}
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
