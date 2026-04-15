import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const urgencyColor = (urgency) => {
  if (!urgency) return { background: '#f7fafc', color: '#4a5568' };
  if (urgency.toLowerCase() === 'high') return { background: '#fff5f5', color: '#c53030' };
  if (urgency.toLowerCase() === 'moderate') return { background: '#fffbeb', color: '#b7791f' };
  return { background: '#f0fff4', color: '#276749' };
};

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;
  const [langFilter, setLangFilter] = React.useState('All');

  const data = state ? {
    recommendedDoctor: state.recommendedDoctor,
    urgency: state.urgency,
    advice: state.advice,
    clinics: state.clinics || [],
  } : null;

  if (!data) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <p style={{ color: '#718096', fontSize: '16px', marginBottom: '16px' }}>No results found.</p>
        <button
          onClick={() => navigate('/symptoms')}
          style={{ background: '#2563eb', color: '#fff', padding: '10px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '15px' }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>

        {/* AI Suggestion Card */}
        <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', padding: '28px', marginBottom: '24px', borderLeft: '4px solid #2563eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '22px' }}>🤖</span>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: 0 }}>MediFind AI Suggestion</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div style={{ background: '#ebf8ff', borderRadius: '12px', padding: '16px' }}>
              <p style={{ fontSize: '11px', color: '#3182ce', fontWeight: '600', marginBottom: '6px' }}>RECOMMENDED DOCTOR</p>
              <p style={{ fontSize: '14px', color: '#1a202c', fontWeight: '600', margin: 0 }}>{data.recommendedDoctor}</p>
            </div>
            <div style={{ ...urgencyColor(data.urgency), borderRadius: '12px', padding: '16px' }}>
              <p style={{ fontSize: '11px', fontWeight: '600', marginBottom: '6px', opacity: 0.7 }}>URGENCY LEVEL</p>
              <p style={{ fontSize: '14px', fontWeight: '700', margin: 0 }}>{data.urgency}</p>
            </div>
            <div style={{ background: '#f7fafc', borderRadius: '12px', padding: '16px' }}>
              <p style={{ fontSize: '11px', color: '#718096', fontWeight: '600', marginBottom: '6px' }}>AI ADVICE</p>
              <p style={{ fontSize: '13px', color: '#4a5568', margin: 0 }}>{data.advice}</p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1a202c', margin: 0 }}>
            Nearby Clinics in Nagpur
          </h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', 'English', 'Hindi', 'Marathi', 'Telugu'].map(lang => (
              <button
                key={lang}
                onClick={() => setLangFilter(lang)}
                style={{
                  padding: '6px 14px', borderRadius: '20px',
                  border: '1.5px solid',
                  borderColor: langFilter === lang ? '#2563eb' : '#e2e8f0',
                  background: langFilter === lang ? '#ebf8ff' : '#f7fafc',
                  color: langFilter === lang ? '#2563eb' : '#4a5568',
                  fontWeight: '600', fontSize: '13px', cursor: 'pointer'
                }}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Clinic Cards */}
        {data.clinics.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {data.clinics
              .filter(clinic =>
                langFilter === 'All' ? true : clinic.languages?.includes(langFilter)
              )
              .map((clinic) => (
                <div
                  key={clinic._id}
                  onClick={() => navigate(`/doctor/${clinic._id}`, { state: { clinic } })}
                  style={{ background: '#fff', borderRadius: '14px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', padding: '20px', border: '1px solid #e2e8f0', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: '0 0 4px 0' }}>{clinic.name}</h4>
                      <p style={{ fontSize: '13px', color: '#3182ce', margin: '0 0 4px 0' }}>{clinic.specialization}</p>
                      <p style={{ fontSize: '12px', color: '#718096', margin: 0 }}>📍 {clinic.address}</p>
                    </div>
                    <span style={{
                      fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px',
                      background: clinic.openNow ? '#f0fff4' : '#fff5f5',
                      color: clinic.openNow ? '#276749' : '#c53030'
                    }}>
                      {clinic.openNow ? '✅ Open Now' : '❌ Closed'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', marginTop: '14px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '13px', color: '#4a5568' }}>💰 ₹{clinic.fee}</span>
                    <span style={{ fontSize: '13px', color: '#4a5568' }}>📍 {clinic.distance}</span>
                    <span style={{ fontSize: '13px', color: '#4a5568' }}>⭐ {clinic.rating}</span>
                    <span style={{ fontSize: '13px', color: '#4a5568' }}>🗣️ {clinic.languages?.join(', ')}</span>
                    <span style={{ fontSize: '13px', color: '#4a5568' }}>🕐 {clinic.timing}</span>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div style={{ background: '#fff', borderRadius: '14px', padding: '24px', textAlign: 'center', color: '#718096' }}>
            No clinics found. Try different symptoms.
          </div>
        )}

        {/* Emergency Button */}
        <button
          onClick={() => navigate('/emergency')}
          style={{ width: '100%', marginTop: '24px', padding: '16px', background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '14px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}
        >
          🚨 Emergency Help
        </button>

        <button
          onClick={() => navigate('/symptoms')}
          style={{ width: '100%', marginTop: '12px', padding: '14px', background: '#fff', color: '#4a5568', border: '1px solid #e2e8f0', borderRadius: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}
        >
          ← Check Different Symptoms
        </button>

      </div>
    </div>
  );
}