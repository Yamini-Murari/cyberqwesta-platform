import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ForgotModal({ isOpen, onClose }) {
    const { API_BASE_URL } = useApp();
    const [email, setEmail] = useState('');
    const [newPass, setNewPass] = useState('');
    const [confirmPass, setConfirmPass] = useState('');
    const [showResetFields, setShowResetFields] = useState(false);
    const [resultMsg, setResultMsg] = useState('');
    const [resultType, setResultType] = useState(''); // 'info', 'danger', 'warning', 'success'
    const [showNewPass, setShowNewPass] = useState(false);

    const handleRecover = async () => {
        if (!email) {
            setResultType('warning');
            setResultMsg('Please enter your email.');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/recover`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            if (response.ok) {
                setResultType('info');
                setResultMsg('<strong>Account found.</strong> Create a new password below.');
                setShowResetFields(true);
            } else {
                throw new Error("NOT FOUND");
            }
        } catch (err) {
            setResultType('danger');
            setResultMsg('<strong>Account not found.</strong> Check the email or create a profile.');
            setShowResetFields(false);
        }
    };

    const handleSetNewPassword = async () => {
        if (!newPass || newPass.length < 4) {
            setResultType('warning');
            setResultMsg('Password should be at least 4 characters.');
            return;
        }
        if (newPass !== confirmPass) {
            setResultType('warning');
            setResultMsg('Passwords do not match.');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password: newPass })
            });

            if (!response.ok) throw new Error("RESET FAILED");

            setResultType('success');
            setResultMsg('Password updated. You can close this window and login.');
            setShowResetFields(false);
        } catch (err) {
            setResultType('danger');
            setResultMsg('Error resetting password.');
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1" aria-hidden="false" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header border-secondary">
                            <h5 className="modal-title cyber-header fs-6">Password Recovery</h5>
                            <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose}></button>
                        </div>
                        <div className="modal-body">
                            <p className="small text-secondary">Enter your registered email to reset your password.</p>
                            <label htmlFor="recoveryEmail">Registered Email</label>
                            <input 
                                type="email" 
                                id="recoveryEmail" 
                                className="form-control mb-3" 
                                placeholder="hero@mail.com" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                            {showResetFields && (
                                <div id="resetFields">
                                    <label htmlFor="newPass">New Password</label>
                                    <div className="input-group mb-2">
                                        <input 
                                            type={showNewPass ? 'text' : 'password'} 
                                            id="newPass" 
                                            className="form-control" 
                                            placeholder="Create new password" 
                                            value={newPass}
                                            onChange={(e) => setNewPass(e.target.value)}
                                        />
                                        <button 
                                            className="btn btn-outline-info" 
                                            type="button" 
                                            onClick={() => setShowNewPass(!showNewPass)}
                                        >
                                            {showNewPass ? 'Hide' : 'Show'}
                                        </button>
                                    </div>
                                    <label htmlFor="confirmPass">Confirm Password</label>
                                    <input 
                                        type="password" 
                                        id="confirmPass" 
                                        className="form-control mb-3" 
                                        placeholder="Re-enter password" 
                                        value={confirmPass}
                                        onChange={(e) => setConfirmPass(e.target.value)}
                                    />
                                </div>
                            )}

                            {resultMsg && (
                                <div 
                                    className={`alert alert-${resultType === 'warning' ? 'warning' : resultType === 'danger' ? 'danger' : resultType === 'success' ? 'success' : 'info'} small`} 
                                    role="status" 
                                    aria-live="polite"
                                    dangerouslySetInnerHTML={{ __html: resultMsg }}
                                ></div>
                            )}
                        </div>
                        <div className="modal-footer border-secondary">
                            {!showResetFields && resultType !== 'success' && (
                                <button type="button" className="btn btn-outline-info" onClick={handleRecover}>Find Account</button>
                            )}
                            {showResetFields && (
                                <button type="button" className="btn btn-info" onClick={handleSetNewPassword}>Set New Password</button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show" onClick={onClose}></div>
        </>
    );
}
