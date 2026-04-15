import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    // Don't show navbar on home page — it has its own nav
    if (location.pathname === '/') return null;

    return (
        <nav style={{
            background: '#fff',
            borderBottom: '1px solid #e2e8f0',
            padding: '0 24px',
            height: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 1px 8px rgba(0,0,0,0.06)'
        }}>
            {/* Logo */}
            <div
                onClick={() => navigate('/')}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            >
                <span style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700' }}>✚</span>
                <span style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c' }}>MediFind</span>
            </div>

            {/* Nav Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                    onClick={() => navigate('/symptoms')}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: location.pathname === '/symptoms' ? '#ebf8ff' : 'transparent',
                        color: location.pathname === '/symptoms' ? '#2563eb' : '#4a5568',
                        fontWeight: '600',
                        fontSize: '14px',
                        cursor: 'pointer'
                    }}
                >
                    🔍 Find Doctor
                </button>

                <button
                    onClick={() => navigate('/translator')}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: location.pathname === '/translator' ? '#faf5ff' : 'transparent',
                        color: location.pathname === '/translator' ? '#553c9a' : '#4a5568',
                        fontWeight: '600',
                        fontSize: '14px',
                        cursor: 'pointer'
                    }}
                >
                    🌐 Translator
                </button>
                <button
                    onClick={() => navigate('/costs')}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: location.pathname === '/costs' ? '#fffbeb' : 'transparent',
                        color: location.pathname === '/costs' ? '#d97706' : '#4a5568',
                        fontWeight: '600',
                        fontSize: '14px',
                        cursor: 'pointer'
                    }}
                >
                    💰 Cost Guide
                </button>
                <button
                    onClick={() => navigate('/emergency')}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: location.pathname === '/emergency' ? '#fff5f5' : 'transparent',
                        color: location.pathname === '/emergency' ? '#e53e3e' : '#4a5568',
                        fontWeight: '600',
                        fontSize: '14px',
                        cursor: 'pointer'
                    }}
                >
                    🚨 Emergency
                </button>
                <button
                    onClick={() => navigate('/firstaid')}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        background: location.pathname === '/firstaid' ? '#ecfdf5' : 'transparent',
                        color: location.pathname === '/firstaid' ? '#059669' : '#4a5568',
                        fontWeight: '600',
                        fontSize: '14px',
                        cursor: 'pointer'
                    }}
                >
                    🏠 First Aid
                </button>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0',
                        background: '#fff',
                        color: '#4a5568',
                        fontWeight: '600',
                        fontSize: '14px',
                        cursor: 'pointer'
                    }}
                >
                    Home
                </button>
            </div>
        </nav>
    );
}