import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Leaderboard() {
    const { currentUser, playSound, API_BASE_URL, logout } = useApp();
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const loadLeaderboard = async () => {
        setLoading(true);
        setError(false);
        try {
            const response = await fetch(`${API_BASE_URL}/progress/leaderboard`);
            if (!response.ok) throw new Error('Failed to fetch leaderboard');
            const data = await response.json();
            setUsers(data);
        } catch (err) {
            console.error(err);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        document.title = "CyberQwesta - Global Leaderboard";
        if (!currentUser) {
            navigate('/');
            return;
        }
        loadLeaderboard();
    }, []);

    const handleLogout = () => {
        playSound('click');
        logout();
        navigate('/');
    };

    if (!currentUser) return null;

    return (
        <div className="min-vh-100">
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg mb-4">
                <div className="container">
                    <Link className="navbar-brand text-info" to="/dashboard" onClick={() => playSound('click')}>
                        <span style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1.5rem' }}>CyberQwesta</span>
                    </Link>
                    <div className="d-flex gap-3">
                        <Link to="/dashboard" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Dashboard</Link>
                        <Link to="/missions" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Missions</Link>
                        <Link to="/leaderboard" className="btn btn-info btn-sm" onClick={() => playSound('click')}>Leaderboard</Link>
                        <Link to="/progress" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>My Progress</Link>
                        <Link to="/profile" className="btn btn-outline-light btn-sm" onClick={() => playSound('click')}>Profile</Link>
                        <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
                    </div>
                </div>
            </nav>

            <div className="container pb-5">
                <h1 className="cyber-header text-center mb-5 text-info" style={{ fontSize: '2.5rem' }}>🏆 Global Leaderboard</h1>

                {/* Loading */}
                {loading && (
                    <div id="loading" className="text-center py-5">
                        <div className="spinner-border text-info" role="status"></div>
                        <p className="text-secondary mt-3">Loading leaderboard...</p>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <div className="text-center py-5">
                        <p className="text-danger">Failed to load leaderboard!</p>
                        <button className="btn btn-info btn-sm mt-2" onClick={loadLeaderboard}>Retry</button>
                    </div>
                )}

                {/* Leaderboard Table */}
                {!loading && !error && (
                    <div id="leaderboard-content">
                        <div className="terminal-box p-4">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead className="text-info">
                                        <tr>
                                            <th>Rank</th>
                                            <th>Player Name</th>
                                            <th>Score</th>
                                            <th>Missions Completed</th>
                                        </tr>
                                    </thead>
                                    <tbody id="leaderboard-tbody">
                                        {users.map((user, index) => {
                                            const rank = index + 1;
                                            let rankClass = 'rank-default';
                                            if (rank === 1) rankClass = 'rank-1';
                                            if (rank === 2) rankClass = 'rank-2';
                                            if (rank === 3) rankClass = 'rank-3';

                                            return (
                                                <tr key={user.id || index} className="leaderboard-row">
                                                    <td>
                                                        <div 
                                                            className={`rank-badge ${rankClass}`}
                                                            style={{
                                                                width: '35px',
                                                                height: '35px',
                                                                borderRadius: '50%',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontWeight: 'bold'
                                                            }}
                                                        >
                                                            {rank}
                                                        </div>
                                                    </td>
                                                    <td><strong>{user.username}</strong></td>
                                                    <td><span className="text-info">{user.score}</span></td>
                                                    <td><span className="text-success">{user.missionsCompleted}</span></td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
