import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LANGUAGES = [
  { code: 'hindi', label: 'हिंदी', name: 'Hindi', flag: '🇮🇳' },
  { code: 'marathi', label: 'मराठी', name: 'Marathi', flag: '🇮🇳' },
  { code: 'telugu', label: 'తెలుగు', name: 'Telugu', flag: '🇮🇳' },
  { code: 'tamil', label: 'தமிழ்', name: 'Tamil', flag: '🇮🇳' },
  { code: 'kannada', label: 'ಕನ್ನಡ', name: 'Kannada', flag: '🇮🇳' },
  { code: 'bengali', label: 'বাংলা', name: 'Bengali', flag: '🇮🇳' },
];

export default function AITranslator() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!input.trim()) {
      setError('Please describe your symptoms first.');
      return;
    }
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: input,
          language: selectedLang.name
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError('Translation failed. Make sure backend is running.');
    }
    setLoading(false);
  };

  const urgencyConfig = (urgency) => {
    if (urgency === 'High') return { bg: '#fff5f5', color: '#c53030', border: '#fed7d7', icon: '🔴' };
    if (urgency === 'Moderate') return { bg: '#fffbeb', color: '#b7791f', border: '#fde68a', icon: '🟡' };
    return { bg: '#f0fff4', color: '#276749', border: '#c6f6d5', icon: '🟢' };
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px 60px' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>

        {/* Hero Header */}
        <div style={{
          background: 'linear-gradient(135deg, #4c1d95 0%, #2563eb 100%)',
          borderRadius: '20px',
          padding: '36px 32px',
          marginBottom: '24px',
          color: '#fff',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative circles */}
          <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '30px', margin: '0 auto 16px'
          }}>🌐</div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0', letterSpacing: '-0.3px' }}>
            AI Medical Translator
          </h1>
          <p style={{ fontSize: '14px', opacity: 0.8, margin: 0, lineHeight: 1.6 }}>
            Describe your symptoms in English — show the translation to your doctor
          </p>

          {/* Stats Row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '20px' }}>
            {['6 Languages', 'Instant Result', 'AI Powered'].map((s, i) => (
              <div key={i} style={{ fontSize: '12px', opacity: 0.85, fontWeight: '600' }}>
                ✓ {s}
              </div>
            ))}
          </div>
        </div>

        {/* Input Card */}
        <div style={{
          background: '#fff',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '20px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.07)'
        }}>
          {/* Step 1 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div style={{
              width: '26px', height: '26px', borderRadius: '50%',
              background: '#4c1d95', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: '700', flexShrink: 0
            }}>1</div>
            <p style={{ fontSize: '13px', fontWeight: '600', color: '#4a5568', margin: 0 }}>
              DESCRIBE YOUR SYMPTOMS IN ENGLISH
            </p>
          </div>

          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. I have fever and stomach pain since morning. I feel very weak and dizzy."
            style={{
              width: '100%', minHeight: '110px', padding: '14px 16px',
              border: '1.5px solid #e2e8f0', borderRadius: '12px',
              fontSize: '15px', resize: 'vertical', outline: 'none',
              fontFamily: 'inherit', boxSizing: 'border-box',
              color: '#1a202c', lineHeight: 1.6,
              transition: 'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = '#553c9a'}
            onBlur={e => e.target.style.borderColor = '#e2e8f0'}
          />

          {/* Character count */}
          <p style={{ fontSize: '11px', color: '#a0aec0', textAlign: 'right', margin: '4px 0 20px 0' }}>
            {input.length} characters
          </p>

          {/* Step 2 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <div style={{
              width: '26px', height: '26px', borderRadius: '50%',
              background: '#4c1d95', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: '700', flexShrink: 0
            }}>2</div>
            <p style={{ fontSize: '13px', fontWeight: '600', color: '#4a5568', margin: 0 }}>
              SELECT TARGET LANGUAGE
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang)}
                style={{
                  padding: '9px 16px',
                  borderRadius: '12px',
                  border: '1.5px solid',
                  borderColor: selectedLang.code === lang.code ? '#553c9a' : '#e2e8f0',
                  background: selectedLang.code === lang.code ? '#faf5ff' : '#f7fafc',
                  color: selectedLang.code === lang.code ? '#553c9a' : '#4a5568',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  boxShadow: selectedLang.code === lang.code ? '0 0 0 3px #e9d8fd' : 'none'
                }}
              >
                {lang.flag} {lang.label} · {lang.name}
              </button>
            ))}
          </div>

          {/* Translate Button */}
          <button
            onClick={handleTranslate}
            disabled={loading}
            style={{
              width: '100%',
              padding: '16px',
              background: loading
                ? '#a0aec0'
                : 'linear-gradient(135deg, #4c1d95, #2563eb)',
              color: '#fff',
              border: 'none',
              borderRadius: '14px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: loading ? 'not-allowed' : 'pointer',
              letterSpacing: '0.3px',
              boxShadow: loading ? 'none' : '0 4px 14px rgba(85,60,154,0.35)',
              transition: 'all 0.2s'
            }}
          >
            {loading ? '⏳ Translating your symptoms...' : '🌐 Translate with AI'}
          </button>

          {error && (
            <div style={{
              marginTop: '12px', padding: '12px 14px',
              background: '#fff5f5', border: '1px solid #fed7d7',
              borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              <span>⚠️</span>
              <p style={{ color: '#c53030', fontSize: '13px', margin: 0 }}>{error}</p>
            </div>
          )}
        </div>

        {/* Result Card */}
        {result && (
          <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: '28px',
            marginBottom: '20px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
            border: '1px solid #e9d8fd',
            animation: 'fadeIn 0.3s ease'
          }}>
            {/* Result Header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '20px', paddingBottom: '16px',
              borderBottom: '1px solid #f0e6ff'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: '#faf5ff', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: '18px'
                }}>🤖</div>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: 0 }}>
                    Translation Result
                  </h3>
                  <p style={{ fontSize: '12px', color: '#805ad5', margin: 0 }}>
                    AI Medical Translator · {selectedLang.name}
                  </p>
                </div>
              </div>
              <span style={{
                fontSize: '11px', fontWeight: '600', padding: '4px 10px',
                background: '#f0fff4', color: '#276749', borderRadius: '20px',
                border: '1px solid #c6f6d5'
              }}>✓ Done</span>
            </div>

            {/* Original */}
            <div style={{
              background: '#f7fafc', borderRadius: '12px',
              padding: '16px', marginBottom: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <p style={{ fontSize: '11px', fontWeight: '700', color: '#a0aec0', margin: '0 0 8px 0', letterSpacing: '0.05em' }}>
                ORIGINAL · ENGLISH
              </p>
              <p style={{ fontSize: '15px', color: '#1a202c', margin: 0, lineHeight: 1.6 }}>
                {result.original}
              </p>
            </div>

            {/* Translation */}
            <div style={{
              background: 'linear-gradient(135deg, #faf5ff, #ede9fe)',
              borderRadius: '12px', padding: '16px',
              marginBottom: '12px', border: '1px solid #ddd6fe'
            }}>
              <p style={{ fontSize: '11px', fontWeight: '700', color: '#7c3aed', margin: '0 0 8px 0', letterSpacing: '0.05em' }}>
                TRANSLATION · {selectedLang.name.toUpperCase()}
              </p>
              <p style={{ fontSize: '17px', color: '#1a202c', margin: 0, lineHeight: 1.7, fontWeight: '500' }}>
                {result.translation}
              </p>
            </div>

            {/* Doctor Note */}
            {result.doctorNote && (
              <div style={{
                background: '#ebf8ff', borderRadius: '12px',
                padding: '16px', marginBottom: '12px',
                border: '1px solid #bee3f8'
              }}>
                <p style={{ fontSize: '11px', fontWeight: '700', color: '#2b6cb0', margin: '0 0 8px 0', letterSpacing: '0.05em' }}>
                  📋 DOCTOR'S NOTE · AI GENERATED
                </p>
                <p style={{ fontSize: '14px', color: '#1a202c', margin: 0, lineHeight: 1.6 }}>
                  {result.doctorNote}
                </p>
              </div>
            )}

            {/* Urgency */}
            {result.urgency && (() => {
              const uc = urgencyConfig(result.urgency);
              return (
                <div style={{
                  background: uc.bg, borderRadius: '12px',
                  padding: '16px', border: `1px solid ${uc.border}`,
                  marginBottom: '16px'
                }}>
                  <p style={{ fontSize: '11px', fontWeight: '700', color: uc.color, margin: '0 0 6px 0', letterSpacing: '0.05em', opacity: 0.8 }}>
                    URGENCY LEVEL
                  </p>
                  <p style={{ fontSize: '15px', fontWeight: '700', color: uc.color, margin: 0 }}>
                    {uc.icon} {result.urgency} — {result.urgencyNote}
                  </p>
                </div>
              );
            })()}

            {/* Show to doctor tip */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '8px', padding: '12px',
              background: '#fffbeb', borderRadius: '10px',
              border: '1px solid #fde68a'
            }}>
              <span style={{ fontSize: '16px' }}>💡</span>
              <p style={{ fontSize: '13px', color: '#92400e', margin: 0, fontWeight: '500' }}>
                Show this screen to the doctor or receptionist
              </p>
            </div>
          </div>
        )}

        {/* Bottom Buttons */}
        <button
          onClick={() => navigate('/symptoms')}
          style={{
            width: '100%', padding: '15px',
            background: '#2563eb', color: '#fff',
            border: 'none', borderRadius: '14px',
            fontSize: '15px', fontWeight: '700',
            cursor: 'pointer', marginBottom: '10px',
            boxShadow: '0 4px 14px rgba(37,99,235,0.3)'
          }}
        >
          🔍 Find a Doctor Nearby
        </button>
        <button
          onClick={() => navigate(-1)}
          style={{
            width: '100%', padding: '14px',
            background: '#fff', color: '#4a5568',
            border: '1.5px solid #e2e8f0', borderRadius: '14px',
            fontSize: '15px', fontWeight: '600', cursor: 'pointer'
          }}
        >
          ← Go Back
        </button>

      </div>
    </div>
  );
}