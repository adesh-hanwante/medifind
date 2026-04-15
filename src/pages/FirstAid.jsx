import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const firstAidData = {
  'Fever': {
    icon: '🌡️',
    color: '#dc2626',
    lightColor: '#fff5f5',
    severity: 'Moderate',
    description: 'Body temperature above 98.6°F (37°C)',
    remedies: [
      { icon: '💧', tip: 'Drink plenty of water and ORS to stay hydrated' },
      { icon: '🛏️', tip: 'Rest in a cool, well-ventilated room' },
      { icon: '🧊', tip: 'Apply cold compress on forehead and neck' },
      { icon: '👕', tip: 'Wear light cotton clothing' },
      { icon: '🍵', tip: 'Drink warm ginger or tulsi tea' },
      { icon: '🚫', tip: 'Avoid heavy meals and oily food' },
    ],
    warning: 'Visit doctor immediately if fever exceeds 103°F or lasts more than 3 days'
  },
  'Headache': {
    icon: '🤕',
    color: '#7c3aed',
    lightColor: '#f5f3ff',
    severity: 'Low',
    description: 'Pain or pressure in the head or neck area',
    remedies: [
      { icon: '🌑', tip: 'Rest in a quiet, dark room away from screens' },
      { icon: '💧', tip: 'Drink water — dehydration causes headaches' },
      { icon: '🧊', tip: 'Apply cold or warm compress on forehead' },
      { icon: '💆', tip: 'Gently massage temples in circular motion' },
      { icon: '☕', tip: 'Small amount of caffeine (tea/coffee) may help' },
      { icon: '😮‍💨', tip: 'Practice slow deep breathing for 5 minutes' },
    ],
    warning: 'Seek emergency care if headache is sudden and severe like a thunderclap'
  },
  'Stomach Pain': {
    icon: '🤢',
    color: '#059669',
    lightColor: '#ecfdf5',
    severity: 'Moderate',
    description: 'Pain, cramping or discomfort in the abdomen',
    remedies: [
      { icon: '💧', tip: 'Sip warm water or clear fluids slowly' },
      { icon: '🍌', tip: 'Eat bland foods — banana, rice, toast' },
      { icon: '🫖', tip: 'Drink warm ginger or peppermint tea' },
      { icon: '🛏️', tip: 'Rest lying on your side with knees bent' },
      { icon: '🚫', tip: 'Avoid spicy, fried or dairy foods' },
      { icon: '🔥', tip: 'Apply warm water bottle on abdomen' },
    ],
    warning: 'Go to emergency if pain is severe, or accompanied by blood in stool'
  },
  'Cold & Cough': {
    icon: '🤧',
    color: '#0284c7',
    lightColor: '#f0f9ff',
    severity: 'Low',
    description: 'Runny nose, sneezing and throat irritation',
    remedies: [
      { icon: '🫖', tip: 'Drink warm fluids — honey-lemon tea, soups' },
      { icon: '💨', tip: 'Steam inhalation with eucalyptus oil' },
      { icon: '🧂', tip: 'Gargle with warm salt water twice a day' },
      { icon: '🛏️', tip: 'Rest and sleep with head slightly elevated' },
      { icon: '🍯', tip: 'Take a spoon of honey to soothe throat' },
      { icon: '🏠', tip: 'Stay indoors in warm environment' },
    ],
    warning: 'See doctor if cough produces blood or lasts more than 2 weeks'
  },
  'Vomiting': {
    icon: '🤮',
    color: '#d97706',
    lightColor: '#fffbeb',
    severity: 'Moderate',
    description: 'Forceful emptying of stomach contents',
    remedies: [
      { icon: '💧', tip: 'Sip small amounts of water every 15 minutes' },
      { icon: '🧂', tip: 'Drink ORS to replace lost salts and fluids' },
      { icon: '🍚', tip: 'Once settled, eat small bland meals like rice' },
      { icon: '🫖', tip: 'Ginger tea helps reduce nausea significantly' },
      { icon: '🛏️', tip: 'Rest and avoid sudden movements' },
      { icon: '🚫', tip: 'Avoid solid food for 2–3 hours after vomiting' },
    ],
    warning: 'Seek help if vomiting continues for more than 24 hours or contains blood'
  },
  'Skin Rash': {
    icon: '🔴',
    color: '#db2777',
    lightColor: '#fdf2f8',
    severity: 'Low',
    description: 'Redness, itching or irritation on skin',
    remedies: [
      { icon: '❄️', tip: 'Apply cold compress to reduce itching and swelling' },
      { icon: '🧴', tip: 'Use calamine lotion on affected area' },
      { icon: '🚿', tip: 'Wash area gently with mild soap and cool water' },
      { icon: '👕', tip: 'Wear loose cotton clothing to avoid irritation' },
      { icon: '✋', tip: 'Avoid scratching — it worsens the rash' },
      { icon: '🚫', tip: 'Avoid perfumes and harsh chemicals on skin' },
    ],
    warning: 'Go to doctor immediately if rash spreads rapidly or causes difficulty breathing'
  },
  'Back Pain': {
    icon: '🦴',
    color: '#92400e',
    lightColor: '#fffbeb',
    severity: 'Low',
    description: 'Pain or stiffness in the upper or lower back',
    remedies: [
      { icon: '🔥', tip: 'Apply warm compress or heating pad on the area' },
      { icon: '🧊', tip: 'Use ice pack for first 48 hours after injury' },
      { icon: '🛏️', tip: 'Rest but avoid prolonged bed rest' },
      { icon: '🧘', tip: 'Try gentle stretching — child pose, cat-cow' },
      { icon: '🪑', tip: 'Sit straight with lumbar support' },
      { icon: '🚶', tip: 'Short gentle walks help more than complete rest' },
    ],
    warning: 'See doctor if pain radiates to legs or is accompanied by numbness'
  },
  'Dizziness': {
    icon: '😵',
    color: '#0891b2',
    lightColor: '#ecfeff',
    severity: 'Moderate',
    description: 'Feeling of spinning, lightheadedness or imbalance',
    remedies: [
      { icon: '🪑', tip: 'Sit or lie down immediately to prevent falling' },
      { icon: '💧', tip: 'Drink water — dizziness is often from dehydration' },
      { icon: '🍬', tip: 'Eat something light if you haven\'t eaten recently' },
      { icon: '😮‍💨', tip: 'Take slow deep breaths to calm your system' },
      { icon: '🚫', tip: 'Avoid sudden head movements' },
      { icon: '☀️', tip: 'Move to fresh air if in a stuffy room' },
    ],
    warning: 'Call emergency if dizziness is with chest pain, fainting or slurred speech'
  },
};

export default function FirstAid() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('Fever');
  const current = firstAidData[selected];

  const severityStyle = (severity) => {
    if (severity === 'High') return { bg: '#fff5f5', color: '#dc2626' };
    if (severity === 'Moderate') return { bg: '#fffbeb', color: '#d97706' };
    return { bg: '#f0fff4', color: '#059669' };
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: '4px solid #059669' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <span style={{ fontSize: '28px' }}>🏠</span>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#1a202c', margin: 0 }}>First Aid & Home Remedies</h1>
          </div>
          <p style={{ fontSize: '14px', color: '#718096', margin: 0 }}>Safe remedies while you wait for medical help — no medication needed</p>
        </div>

        {/* Symptom Selector */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: '12px', fontWeight: '600', color: '#718096', margin: '0 0 12px 0' }}>SELECT YOUR SYMPTOM</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {Object.keys(firstAidData).map(symptom => (
              <button
                key={symptom}
                onClick={() => setSelected(symptom)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '20px',
                  border: '1.5px solid',
                  borderColor: selected === symptom ? firstAidData[symptom].color : '#e2e8f0',
                  background: selected === symptom ? firstAidData[symptom].lightColor : '#f7fafc',
                  color: selected === symptom ? firstAidData[symptom].color : '#4a5568',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {firstAidData[symptom].icon} {symptom}
              </button>
            ))}
          </div>
        </div>

        {/* Main Card */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>

          {/* Title Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>{current.icon}</span>
              <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1a202c', margin: 0 }}>{selected}</h2>
            </div>
            <span style={{
              fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px',
              background: severityStyle(current.severity).bg,
              color: severityStyle(current.severity).color
            }}>
              {current.severity} severity
            </span>
          </div>

          <p style={{ fontSize: '14px', color: '#718096', margin: '0 0 20px 0' }}>{current.description}</p>

          {/* Remedies */}
          <p style={{ fontSize: '12px', fontWeight: '600', color: '#718096', margin: '0 0 12px 0' }}>🏠 WHAT TO DO AT HOME</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            {current.remedies.map((remedy, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  padding: '12px 14px',
                  background: i % 2 === 0 ? current.lightColor : '#f7fafc',
                  borderRadius: '10px',
                  border: `1px solid ${i % 2 === 0 ? current.color + '20' : '#e2e8f0'}`
                }}
              >
                <span style={{ fontSize: '20px', flexShrink: 0 }}>{remedy.icon}</span>
                <p style={{ fontSize: '14px', color: '#1a202c', margin: 0, lineHeight: 1.5 }}>{remedy.tip}</p>
              </div>
            ))}
          </div>

          {/* Warning */}
          <div style={{ background: '#fff5f5', borderRadius: '10px', padding: '14px 16px', border: '1px solid #fed7d7' }}>
            <p style={{ fontSize: '13px', color: '#c53030', margin: 0, fontWeight: '500' }}>
              ⚠️ {current.warning}
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{ background: '#fffbeb', borderRadius: '12px', padding: '14px 16px', marginBottom: '20px', border: '1px solid #fde68a' }}>
          <p style={{ fontSize: '13px', color: '#92400e', margin: 0 }}>
            ℹ️ These are general first aid tips only. They do not replace professional medical advice. Always consult a doctor for proper diagnosis.
          </p>
        </div>

        {/* Buttons */}
        <button
          onClick={() => navigate('/symptoms')}
          style={{ width: '100%', padding: '14px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '10px' }}
        >
          🔍 Find a Doctor Nearby
        </button>
        <button
          onClick={() => navigate('/emergency')}
          style={{ width: '100%', padding: '14px', background: '#fff5f5', color: '#e53e3e', border: '1px solid #fed7d7', borderRadius: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '10px' }}
        >
          🚨 Emergency Help
        </button>
        <button
          onClick={() => navigate(-1)}
          style={{ width: '100%', padding: '14px', background: '#fff', color: '#4a5568', border: '1px solid #e2e8f0', borderRadius: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}
        >
          ← Go Back
        </button>

      </div>
    </div>
  );
}