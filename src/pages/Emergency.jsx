import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Emergency() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sosStatus, setSosStatus] = useState('idle');
  const [sosLocation, setSosLocation] = useState(null);
  const [sosError, setSosError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/emergency')
      .then((res) => res.json())
      .then((data) => {
        setHospitals(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSOS = () => {
    setSosStatus('locating');
    setSosError('');

    if (!navigator.geolocation) {
      setSosError('Geolocation not supported. Call 108 manually.');
      setSosStatus('idle');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setSosLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });

        setSosStatus('located');

        setTimeout(() => {
          setSosStatus('calling');
          window.location.href = 'tel:108';
        }, 2000);
      },
      () => {
        setSosError('Could not get location. Please call 108 manually.');
        setSosStatus('idle');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fff5f5', padding: '30px 20px 60px' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>

        {/* Header */}
        <div
          style={{
            background: '#e53e3e',
            borderRadius: '20px',
            padding: '28px',
            marginBottom: '20px',
            textAlign: 'center',
            color: '#fff',
          }}
        >
          <p style={{ fontSize: '44px', margin: '0 0 8px 0' }}>🚨</p>
          <h1 style={{ fontSize: '26px', fontWeight: '800', margin: '0 0 6px 0' }}>
            Emergency Help
          </h1>
          <p style={{ fontSize: '14px', opacity: 0.85, margin: 0 }}>
            Nearest emergency hospitals in Nagpur · GPS enabled
          </p>
        </div>

        {/* SOS Button */}
        <div style={{ marginBottom: '20px' }}>
          <button
            onClick={sosStatus === 'idle' ? handleSOS : undefined}
            disabled={sosStatus === 'locating' || sosStatus === 'calling'}
            style={{
              width: '100%',
              padding: '20px',
              background:
                sosStatus === 'located' || sosStatus === 'calling'
                  ? '#c53030'
                  : sosStatus === 'locating'
                  ? '#fc8181'
                  : '#e53e3e',
              color: '#fff',
              border: 'none',
              borderRadius: '16px',
              fontSize: '20px',
              fontWeight: '800',
              cursor: sosStatus === 'idle' ? 'pointer' : 'not-allowed',
              boxShadow: '0 6px 24px rgba(229,62,62,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '28px' }}>
              {sosStatus === 'idle' && '🆘'}
              {sosStatus === 'locating' && '📡'}
              {sosStatus === 'located' && '📍'}
              {sosStatus === 'calling' && '📞'}
            </span>
            <span>
              {sosStatus === 'idle' && 'TAP FOR EMERGENCY SOS'}
              {sosStatus === 'locating' && 'Getting your location...'}
              {sosStatus === 'located' && 'Location found! Calling 108...'}
              {sosStatus === 'calling' && 'Calling Emergency 108...'}
            </span>
          </button>

          {/* Location Display */}
          {sosStatus === 'located' && sosLocation && (
            <div
              style={{
                marginTop: '12px',
                padding: '14px 16px',
                background: '#fff5f5',
                borderRadius: '12px',
                border: '1px solid #fed7d7',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '20px' }}>📍</span>
              <div>
                <p style={{ fontWeight: '700', color: '#c53030', margin: '0 0 2px 0', fontSize: '14px' }}>
                  Location Captured
                </p>
                <p style={{ fontSize: '12px', color: '#718096', margin: 0 }}>
                  Lat: {sosLocation.lat.toFixed(4)}, Lng: {sosLocation.lng.toFixed(4)}
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {sosError && (
            <div
              style={{
                marginTop: '12px',
                padding: '14px 16px',
                background: '#fffbeb',
                borderRadius: '12px',
                border: '1px solid #fde68a',
              }}
            >
              <p style={{ fontSize: '13px', color: '#92400e', margin: '0 0 8px 0' }}>
                ⚠️ {sosError}
              </p>
              <a
                href="tel:108"
                style={{
                  display: 'inline-block',
                  padding: '8px 20px',
                  background: '#e53e3e',
                  color: '#fff',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '700',
                  textDecoration: 'none',
                }}
              >
                📞 Call 108 Manually
              </a>
            </div>
          )}
        </div>

        {/* Hospital List */}
        <p style={{ fontSize: '13px', fontWeight: '700', color: '#4a5568' }}>
          🏥 EMERGENCY HOSPITALS NEAR YOU
        </p>

        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading hospitals...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {hospitals
              .filter((h) => h.name !== 'National Ambulance Service')
              .map((hospital, i) => (
                <div
                  key={i}
                  style={{
                    background: '#fff',
                    borderRadius: '14px',
                    padding: '18px 20px',
                    border: '1px solid #fed7d7',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <h4>🏥 {hospital.name}</h4>
                      <p>📍 {hospital.address}</p>
                      <span>🚗 {hospital.distance}</span>
                    </div>

                    {/* ✅ FIXED BUTTON */}
                    <a
                      href={`tel:${hospital.contact}`}
                      style={{
                        background: '#fff5f5',
                        color: '#e53e3e',
                        padding: '10px 16px',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        fontWeight: '700',
                      }}
                    >
                      📞 Call
                    </a>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            width: '100%',
            padding: '14px',
            marginTop: '20px',
            borderRadius: '14px',
            cursor: 'pointer',
          }}
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
}