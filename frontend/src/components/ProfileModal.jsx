import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { toast } from 'react-toastify';

export default function ProfileModal({ isOpen, onClose }) {
    const { currentUser, updateProfile } = useApp();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLoad = () => {
        if (currentUser) {
            setUsername(currentUser.username || '');
            setPassword('');
        }
    };

    // Auto-load once on mount/open for standard React experience, but still support the manual load button
    useEffect(() => {
        if (isOpen) {
            handleLoad();
        }
    }, [isOpen]);

    const handleSave = async () => {
        try {
            await updateProfile(username, password);
            toast.success('Profile updated successfully!');
            onClose();
        } catch (err) {
            toast.error("Failed to update profile: " + err.message);
        }
    };


    if (!isOpen) return null;

    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1" role="dialog" aria-hidden="false">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header border-secondary">
                            <h5 className="modal-title cyber-header fs-6">Edit Profile</h5>
                            <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body">
                            <label htmlFor="editUsername">Your Nickname</label>
                            <input 
                                id="editUsername" 
                                className="form-control mb-3" 
                                placeholder="Choose a nickname..."
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            <label htmlFor="editPassword">New Password</label>
                            <input 
                                id="editPassword" 
                                type="password" 
                                className="form-control" 
                                placeholder="Leave blank to keep current"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="modal-footer border-secondary">
                            <button type="button" className="btn btn-outline-info" onClick={handleLoad}>Load</button>
                            <button type="button" className="btn btn-info" onClick={handleSave}>Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show" onClick={onClose}></div>
        </>
    );
}
