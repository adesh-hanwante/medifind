import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const QUICK_SYMPTOMS = [
  { label: "Fever", icon: "🌡️" },
  { label: "Headache", icon: "🤕" },
  { label: "Cough", icon: "😷" },
  { label: "Chest pain", icon: "💔" },
  { label: "Nausea", icon: "🤢" },
  { label: "Fatigue", icon: "😴" },
  { label: "Sore throat", icon: "🫁" },
  { label: "Back pain", icon: "🦴" },
  { label: "Shortness of breath", icon: "💨" },
  { label: "Dizziness", icon: "😵" },
  { label: "Rash", icon: "🔴" },
  { label: "Vomiting", icon: "🤮" },
];

export default function SymptomChecker() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addSymptom = (symptom) => {
    const trimmed = symptom.trim();
    if (!trimmed) return;
    if (selected.map((s) => s.toLowerCase()).includes(trimmed.toLowerCase())) return;
    setSelected([...selected, trimmed]);
    setInputValue("");
  };

  const removeSymptom = (symptom) => {
    setSelected(selected.filter((s) => s !== symptom));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addSymptom(inputValue);
  };

  const handleSubmit = async () => {
    if (selected.length === 0) {
      setError("Please select at least one symptom.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/symptoms/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: selected }),
      });

      if (!response.ok) throw new Error("Server error");
      const data = await response.json();
      setLoading(false);

      navigate("/results", {
        state: {
          symptoms: selected,
          recommendedDoctor: data.recommendedDoctor,
          urgency: data.urgency,
          advice: data.advice,
          clinics: data.clinics || [],
        },
      });
    } catch (err) {
      setLoading(false);
      setError("Could not connect to server. Make sure your backend is running.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '48px 20px 80px' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>

        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#eff6ff', border: '1px solid #bfdbfe',
            borderRadius: '20px', padding: '6px 16px',
            fontSize: '13px', fontWeight: '600', color: '#2563eb',
            marginBottom: '16px'
          }}>
            🤖 AI-Powered Symptom Analysis
          </div>
          <h1 style={{
            fontSize: '36px', fontWeight: '800', color: '#0f172a',
            margin: '0 0 12px 0', lineHeight: 1.2, letterSpacing: '-0.5px'
          }}>
            How are you feeling?
          </h1>
          <p style={{ fontSize: '16px', color: '#64748b', margin: 0, lineHeight: 1.6 }}>
            Select your symptoms and our AI will find the right doctor for you
          </p>
        </div>

        {/* Step 1 — Type Symptom */}
        <div style={{
          background: '#fff', borderRadius: '20px', padding: '28px',
          marginBottom: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '8px',
              background: '#2563eb', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', fontWeight: '700', flexShrink: 0
            }}>1</div>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
              Type a symptom
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              placeholder="e.g. stomach pain, eye redness..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              style={{
                flex: 1, padding: '13px 16px',
                border: '1.5px solid #e2e8f0', borderRadius: '12px',
                fontSize: '15px', outline: 'none', color: '#0f172a',
                background: '#f8fafc', fontFamily: 'inherit',
                transition: 'border-color 0.2s'
              }}
              onFocus={e => e.target.style.borderColor = '#2563eb'}
              onBlur={e => e.target.style.borderColor = '#e2e8f0'}
            />
            <button
              onClick={() => addSymptom(inputValue)}
              style={{
                padding: '13px 22px', background: '#2563eb', color: '#fff',
                border: 'none', borderRadius: '12px', fontWeight: '700',
                cursor: 'pointer', fontSize: '14px', flexShrink: 0,
                boxShadow: '0 2px 8px rgba(37,99,235,0.3)'
              }}
            >
              Add +
            </button>
          </div>
        </div>

        {/* Step 2 — Quick Select */}
        <div style={{
          background: '#fff', borderRadius: '20px', padding: '28px',
          marginBottom: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '8px',
              background: '#2563eb', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', fontWeight: '700', flexShrink: 0
            }}>2</div>
            <p style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
              Or pick common symptoms
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {QUICK_SYMPTOMS.map(({ label, icon }) => {
              const isSelected = selected.includes(label);
              return (
                <button
                  key={label}
                  onClick={() => isSelected ? removeSymptom(label) : addSymptom(label)}
                  style={{
                    padding: '10px 16px',
                    borderRadius: '12px',
                    border: '1.5px solid',
                    borderColor: isSelected ? '#2563eb' : '#e2e8f0',
                    background: isSelected ? '#eff6ff' : '#f8fafc',
                    color: isSelected ? '#1d4ed8' : '#475569',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.15s',
                    boxShadow: isSelected ? '0 0 0 3px #bfdbfe' : 'none'
                  }}
                >
                  <span style={{ fontSize: '16px' }}>{icon}</span>
                  {label}
                  {isSelected && <span style={{ fontSize: '12px', marginLeft: '2px' }}>✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3 — Selected Symptoms */}
        <div style={{
          background: '#fff', borderRadius: '20px', padding: '28px',
          marginBottom: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
          border: selected.length > 0 ? '1.5px solid #bfdbfe' : '1px solid #f1f5f9'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '8px',
                background: selected.length > 0 ? '#2563eb' : '#94a3b8',
                color: '#fff', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '13px', fontWeight: '700', flexShrink: 0
              }}>3</div>
              <p style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                Your selected symptoms
              </p>
            </div>
            {selected.length > 0 && (
              <span style={{
                fontSize: '12px', fontWeight: '600',
                background: '#eff6ff', color: '#2563eb',
                padding: '4px 10px', borderRadius: '20px'
              }}>
                {selected.length} selected
              </span>
            )}
          </div>

          <div style={{
            minHeight: '56px', padding: '12px',
            background: '#f8fafc', borderRadius: '12px',
            border: '1.5px dashed #e2e8f0',
            display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center'
          }}>
            {selected.length === 0 ? (
              <span style={{ fontSize: '14px', color: '#94a3b8', padding: '4px 4px' }}>
                No symptoms selected yet — pick from above
              </span>
            ) : (
              selected.map((symptom) => (
                <div key={symptom} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  background: '#fff', color: '#1d4ed8',
                  border: '1.5px solid #bfdbfe',
                  borderRadius: '10px', padding: '6px 12px',
                  fontSize: '14px', fontWeight: '600',
                  boxShadow: '0 1px 3px rgba(37,99,235,0.1)'
                }}>
                  {symptom}
                  <button
                    onClick={() => removeSymptom(symptom)}
                    style={{
                      background: '#eff6ff', border: 'none',
                      color: '#93c5fd', fontSize: '16px',
                      cursor: 'pointer', lineHeight: '1',
                      padding: '0', width: '18px', height: '18px',
                      borderRadius: '50', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      fontWeight: '700'
                    }}
                  >×</button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading || selected.length === 0}
          style={{
            width: '100%', padding: '18px',
            background: selected.length === 0
              ? '#e2e8f0'
              : 'linear-gradient(135deg, #1d4ed8, #2563eb)',
            color: selected.length === 0 ? '#94a3b8' : '#fff',
            border: 'none', borderRadius: '16px',
            fontSize: '17px', fontWeight: '800',
            cursor: selected.length === 0 ? 'not-allowed' : 'pointer',
            letterSpacing: '0.2px',
            boxShadow: selected.length === 0 ? 'none' : '0 4px 20px rgba(37,99,235,0.4)',
            transition: 'all 0.2s'
          }}
        >
          {loading ? '🔍 Analyzing symptoms...' : `Find the Right Doctor →`}
        </button>

        {error && (
          <div style={{
            marginTop: '14px', padding: '14px 16px',
            background: '#fff5f5', border: '1px solid #fed7d7',
            borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center'
          }}>
            <span style={{ fontSize: '18px' }}>⚠️</span>
            <p style={{ color: '#c53030', fontSize: '14px', margin: 0 }}>{error}</p>
          </div>
        )}

        {/* Trust Note */}
        <p style={{ textAlign: 'center', fontSize: '13px', color: '#94a3b8', marginTop: '20px' }}>
          🔒 Your symptoms are never stored · Free to use · No sign-up needed
        </p>

      </div>
    </div>
  );
}