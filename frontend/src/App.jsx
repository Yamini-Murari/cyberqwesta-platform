import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Missions from './pages/Missions';
import Game from './pages/Game';
import Leaderboard from './pages/Leaderboard';
import Progress from './pages/Progress';
import Profile from './pages/Profile';
import CheckMessage from './pages/CheckMessage';
import CyberBuddy from './pages/CyberBuddy';


// Custom Logout handler component
function LogoutHandler() {
    const { logout } = useApp();
    React.useEffect(() => {
        logout();
    }, [logout]);
    return <Navigate to="/" replace />;
}

// Route protector for authenticated pages
function PrivateRoute({ children }) {
    const { currentUser } = useApp();
    return currentUser ? children : <Navigate to="/" replace />;
}

function MainApp() {
    const { settings } = useApp();
    const isLightTheme = settings?.lightTheme === undefined ? false : !!settings.lightTheme;
    return (
        <>
            <Router>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/logout" element={<LogoutHandler />} />

                    {/* Protected Private Routes */}
                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                    <Route path="/missions" element={<PrivateRoute><Missions /></PrivateRoute>} />
                    <Route path="/check-message" element={<PrivateRoute><CheckMessage /></PrivateRoute>} />
                    <Route path="/cyber-buddy" element={<PrivateRoute><CyberBuddy /></PrivateRoute>} />
                    <Route path="/game" element={<PrivateRoute><Game /></PrivateRoute>} />
                    <Route path="/leaderboard" element={<PrivateRoute><Leaderboard /></PrivateRoute>} />
                    <Route path="/progress" element={<PrivateRoute><Progress /></PrivateRoute>} />
                    <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />


                    {/* Wildcard Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Router>
            <ToastContainer 
                theme={isLightTheme ? "light" : "dark"} 
                position="top-right"
                autoClose={4000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </>
    );
}

export default function App() {
    return (
        <AppProvider>
            <MainApp />
        </AppProvider>
    );
}

