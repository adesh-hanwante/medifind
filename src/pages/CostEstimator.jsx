import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const costData = {
  'General Physician': {
    icon: '🩺',
    color: '#2563eb',
    lightColor: '#ebf8ff',
    services: [
      { name: 'Consultation', cost: '₹300 – ₹500', time: '15–20 min' },
      { name: 'Follow-up Visit', cost: '₹150 – ₹250', time: '10 min' },
      { name: 'Blood Pressure Check', cost: '₹50 – ₹100', time: '5 min' },
      { name: 'Blood Sugar Test', cost: '₹80 – ₹150', time: '10 min' },
    ]
  },
  'ENT Specialist': {
    icon: '👂',
    color: '#0891b2',
    lightColor: '#ecfeff',
    services: [
      { name: 'Consultation', cost: '₹400 – ₹700', time: '20 min' },
      { name: 'Ear Cleaning', cost: '₹200 – ₹400', time: '15 min' },
      { name: 'Throat Examination', cost: '₹150 – ₹300', time: '10 min' },
      { name: 'Nasal Endoscopy', cost: '₹500 – ₹1000', time: '20 min' },
    ]
  },
  'Dermatologist': {
    icon: '🧴',
    color: '#7c3aed',
    lightColor: '#f5f3ff',
    services: [
      { name: 'Consultation', cost: '₹400 – ₹800', time: '20 min' },
      { name: 'Skin Allergy Test', cost: '₹500 – ₹1500', time: '30 min' },
      { name: 'Minor Procedure', cost: '₹800 – ₹2000', time: '30 min' },
      { name: 'Prescription', cost: '₹200 – ₹500', time: '5 min' },
    ]
  },
  'Gastroenterologist': {
    icon: '🫁',
    color: '#059669',
    lightColor: '#ecfdf5',
    services: [
      { name: 'Consultation', cost: '₹500 – ₹900', time: '25 min' },
      { name: 'Ultrasound Abdomen', cost: '₹800 – ₹1500', time: '30 min' },
      { name: 'Endoscopy', cost: '₹3000 – ₹6000', time: '45 min' },
      { name: 'Stool Test', cost: '₹150 – ₹300', time: '1 day' },
    ]
  },
  'Orthopedic': {
    icon: '🦴',
    color: '#d97706',
    lightColor: '#fffbeb',
    services: [
      { name: 'Consultation', cost: '₹400 – ₹800', time: '20 min' },
      { name: 'X-Ray', cost: '₹300 – ₹700', time: '15 min' },
      { name: 'MRI Scan', cost: '₹4000 – ₹8000', time: '45 min' },
      { name: 'Plaster/Cast', cost: '₹500 – ₹1500', time: '30 min' },
    ]
  },
  'Cardiologist': {
    icon: '❤️',
    color: '#dc2626',
    lightColor: '#fff5f5',
    services: [
      { name: 'Consultation', cost: '₹600 – ₹1200', time: '30 min' },
      { name: 'ECG', cost: '₹200 – ₹500', time: '15 min' },
      { name: 'Echo Test', cost: '₹1500 – ₹3000', time: '30 min' },
      { name: 'Stress Test', cost: '₹2000 – ₹4000', time: '1 hour' },
    ]
  },
  'Neurologist': {
    icon: '🧠',
    color: '#6d28d9',
    lightColor: '#f5f3ff',
    services: [
      { name: 'Consultation', cost: '₹600 – ₹1200', time: '30 min' },
      { name: 'EEG', cost: '₹1500 – ₹3000', time: '45 min' },
      { name: 'CT Scan Head', cost: '₹3000 – ₹6000', time: '30 min' },
      { name: 'MRI Brain', cost: '₹5000 – ₹10000', time: '1 hour' },
    ]
  },
  'Pediatrician': {
    icon: '👶',
    color: '#0284c7',
    lightColor: '#f0f9ff',
    services: [
      { name: 'Consultation', cost: '₹300 – ₹600', time: '20 min' },
      { name: 'Vaccination', cost: '₹200 – ₹1500', time: '10 min' },
      { name: 'Growth Check', cost: '₹150 – ₹300', time: '15 min' },
      { name: 'Blood Test', cost: '₹200 – ₹500', time: '1 day' },
    ]
  },
};

const commonTests = [
  { name: 'Complete Blood Count (CBC)', cost: '₹250 – ₹500', icon: '🩸' },
  { name: 'Blood Sugar (Fasting)', cost: '₹80 – ₹150', icon: '💉' },
  { name: 'Urine Routine Test', cost: '₹100 – ₹200', icon: '🧪' },
  { name: 'X-Ray Chest', cost: '₹300 – ₹600', icon: '📷' },
  { name: 'Typhoid Test', cost: '₹200 – ₹400', icon: '🦠' },
  { name: 'Dengue Test', cost: '₹500 – ₹900', icon: '🦟' },
  { name: 'COVID Rapid Test', cost: '₹300 – ₹500', icon: '😷' },
  { name: 'Liver Function Test', cost: '₹400 – ₹800', icon: '🫀' },
];

export default function CostEstimator() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('General Physician');
  const current = costData[selected];

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: '4px solid #2563eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
            <span style={{ fontSize: '28px' }}>💰</span>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#1a202c', margin: 0 }}>Cost Estimator</h1>
          </div>
          <p style={{ fontSize: '14px', color: '#718096', margin: 0 }}>Estimated medical costs in Nagpur — no billing surprises</p>
        </div>

        {/* Doctor Type Selector */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: '12px', fontWeight: '600', color: '#718096', margin: '0 0 12px 0' }}>SELECT DOCTOR TYPE</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {Object.keys(costData).map(type => (
              <button
                key={type}
                onClick={() => setSelected(type)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '20px',
                  border: '1.5px solid',
                  borderColor: selected === type ? costData[type].color : '#e2e8f0',
                  background: selected === type ? costData[type].lightColor : '#f7fafc',
                  color: selected === type ? costData[type].color : '#4a5568',
                  fontWeight: '600',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {costData[type].icon} {type}
              </button>
            ))}
          </div>
        </div>

        {/* Cost Breakdown */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <span style={{ fontSize: '24px' }}>{current.icon}</span>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', margin: 0 }}>{selected}</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {current.services.map((service, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 16px',
                  background: i === 0 ? current.lightColor : '#f7fafc',
                  borderRadius: '10px',
                  border: `1px solid ${i === 0 ? current.color + '30' : '#e2e8f0'}`
                }}
              >
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1a202c', margin: '0 0 2px 0' }}>{service.name}</p>
                  <p style={{ fontSize: '12px', color: '#718096', margin: 0 }}>⏱ {service.time}</p>
                </div>
                <span style={{
                  fontSize: '15px',
                  fontWeight: '700',
                  color: i === 0 ? current.color : '#1a202c'
                }}>
                  {service.cost}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Common Lab Tests */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1a202c', margin: '0 0 14px 0' }}>🧪 Common Lab Tests in Nagpur</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {commonTests.map((test, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 14px',
                  background: '#f7fafc',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: '13px', color: '#4a5568' }}>{test.icon} {test.name}</span>
                <span style={{ fontSize: '13px', fontWeight: '700', color: '#2563eb', whiteSpace: 'nowrap', marginLeft: '8px' }}>{test.cost}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{ background: '#fffbeb', borderRadius: '12px', padding: '14px 16px', marginBottom: '20px', border: '1px solid #fde68a' }}>
          <p style={{ fontSize: '13px', color: '#92400e', margin: 0 }}>
            ⚠️ These are estimated costs for Nagpur city. Actual charges may vary by clinic and doctor experience.
          </p>
        </div>

        {/* Buttons */}
        <button
          onClick={() => navigate('/symptoms')}
          style={{ width: '100%', padding: '14px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '10px' }}
        >
          🔍 Find a Doctor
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