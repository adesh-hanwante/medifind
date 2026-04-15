import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function DoctorDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const clinic = location.state?.clinic;
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setUserLocation(null)
      );
    }
  }, []);

  if (!clinic) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <p style={{ color: '#718096', fontSize: '16px', marginBottom: '16px' }}>Clinic not found.</p>
        <button onClick={() => navigate(-1)}
          style={{ background: '#2563eb', color: '#fff', padding: '10px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer' }}>
          Go Back
        </button>
      </div>
    );
  }

  const clinicLat = clinic.lat || 21.1458;
  const clinicLng = clinic.lng || 79.0882;

  // Build map URL — shows route if user location available
  const mapSrc = userLocation
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${clinicLng - 0.02},${clinicLat - 0.02},${clinicLng + 0.02},${clinicLat + 0.02}&layer=mapnik&marker=${clinicLat},${clinicLng}`
    : `https://www.openstreetmap.org/export/embed.html?bbox=${clinicLng - 0.02},${clinicLat - 0.02},${clinicLng + 0.02},${clinicLat + 0.02}&layer=mapnik&marker=${clinicLat},${clinicLng}`;

  const googleMapsUrl = userLocation
    ? `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${clinicLat},${clinicLng}`
    : `https://www.google.com/maps/search/?api=1&query=${clinicLat},${clinicLng}`;

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f8', padding: '40px 20px 60px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>

        {/* Header Card */}
        <div style={{
          background: '#fff', borderRadius: '16px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          padding: '28px', marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#1a202c', margin: '0 0 6px 0' }}>{clinic.name}</h1>
              <p style={{ fontSize: '14px', color: '#3182ce', fontWeight: '600', margin: '0 0 4px 0' }}>{clinic.specialization}</p>
              <p style={{ fontSize: '13px', color: '#718096', margin: 0 }}>📍 {clinic.address}</p>
            </div>
            <span style={{
              fontSize: '12px', fontWeight: '600', padding: '6px 14px', borderRadius: '20px',
              background: clinic.openNow ? '#f0fff4' : '#fff5f5',
              color: clinic.openNow ? '#276749' : '#c53030'
            }}>
              {clinic.openNow ? '✅ Open Now' : '❌ Closed'}
            </span>
          </div>

          {/* Info Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {[
              { label: 'CONSULTATION FEE', value: `₹${clinic.fee}`, color: '#2563eb', bg: '#eff6ff' },
              { label: 'DISTANCE', value: clinic.distance, color: '#1a202c', bg: '#f7fafc' },
              { label: 'RATING', value: `⭐ ${clinic.rating} / 5`, color: '#1a202c', bg: '#f7fafc' },
              { label: 'TIMING', value: clinic.timing, color: '#1a202c', bg: '#f7fafc' },
            ].map((item, i) => (
              <div key={i} style={{ background: item.bg, borderRadius: '10px', padding: '14px' }}>
                <p style={{ fontSize: '11px', color: '#a0aec0', fontWeight: '600', margin: '0 0 4px 0' }}>{item.label}</p>
                <p style={{ fontSize: '16px', fontWeight: '700', color: item.color, margin: 0 }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* MAP SECTION */}
        <div style={{
          background: '#fff', borderRadius: '16px',
          padding: '20px', marginBottom: '20px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
        }}>
          {/* Map Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div>
              <p style={{ fontSize: '15px', fontWeight: '700', color: '#1a202c', margin: '0 0 2px 0' }}>
                🗺️ Route to Clinic
              </p>
              <p style={{ fontSize: '12px', color: '#718096', margin: 0 }}>
                {userLocation ? '📍 Your location detected' : '📍 Showing clinic location'}
              </p>
            </div>
            {userLocation && (
              <span style={{
                fontSize: '11px', fontWeight: '600', padding: '4px 10px',
                background: '#f0fff4', color: '#276749',
                borderRadius: '20px', border: '1px solid #c6f6d5'
              }}>
                ✅ GPS Active
              </span>
            )}
          </div>

          {/* OpenStreetMap iframe */}
          <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', marginBottom: '12px' }}>
            <iframe
              title="Clinic Location"
              src={mapSrc}
              width="100%"
              height="300"
              style={{ border: 'none', display: 'block' }}
              loading="lazy"
            />
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#2563eb' }} />
              <span style={{ fontSize: '12px', color: '#718096' }}>Clinic location</span>
            </div>
            {userLocation && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e53e3e' }} />
                <span style={{ fontSize: '12px', color: '#718096' }}>Your location</span>
              </div>
            )}
          </div>

          {/* Google Maps Navigation Button */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '8px', padding: '14px',
              background: 'linear-gradient(135deg, #1d4ed8, #2563eb)',
              color: '#fff', borderRadius: '12px',
              textDecoration: 'none', fontWeight: '700', fontSize: '15px',
              boxShadow: '0 4px 14px rgba(37,99,235,0.3)'
            }}
          >
            🧭 Get Directions on Google Maps
          </a>
        </div>

        {/* Languages */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#4a5568', margin: '0 0 12px 0' }}>🗣️ LANGUAGES SPOKEN</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {clinic.languages?.map((lang, i) => (
              <span key={i} style={{
                background: '#ebf8ff', color: '#2b6cb0',
                padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '500'
              }}>
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Medical Translation Card */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', border: '1px solid #e9d8fd' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#553c9a', margin: '0 0 8px 0' }}>🌐 MEDICAL TRANSLATION CARD</p>
          <p style={{ fontSize: '12px', color: '#718096', margin: '0 0 14px 0' }}>Show this card to the doctor if you have language difficulty</p>
          {[
            { lang: 'ENGLISH', text: 'I am a traveler. I need medical help. Please help me communicate with the doctor.' },
            { lang: 'हिंदी (HINDI)', text: 'मैं एक यात्री हूं। मुझे चिकित्सा सहायता चाहिए। कृपया डॉक्टर से बात करने में मेरी मदद करें।' },
            { lang: 'मराठी (MARATHI)', text: 'मी एक प्रवासी आहे. मला वैद्यकीय मदत हवी आहे. कृपया डॉक्टरांशी बोलण्यात मदत करा.' },
            { lang: 'తెలుగు (TELUGU)', text: 'నేను ఒక యాత్రికుడిని. నాకు వైద్య సహాయం కావాలి. దయచేసి డాక్టర్‌తో మాట్లాడటంలో సహాయం చేయండి.' },
          ].map((item, i) => (
            <div key={i} style={{ background: '#faf5ff', borderRadius: '10px', padding: '14px', marginBottom: '10px' }}>
              <p style={{ fontSize: '11px', color: '#805ad5', fontWeight: '600', margin: '0 0 6px 0' }}>{item.lang}</p>
              <p style={{ fontSize: '14px', color: '#1a202c', margin: 0 }}>{item.text}</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', marginBottom: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: '#4a5568', margin: '0 0 12px 0' }}>📞 CONTACT</p>
          <a href={`tel:${clinic.phone}`} style={{ fontSize: '20px', fontWeight: '700', color: '#2563eb', textDecoration: 'none' }}>
            {clinic.phone}
          </a>
        </div>

        {/* Action Buttons */}
        <a href={`tel:${clinic.phone}`}
          style={{
            display: 'block', width: '100%', padding: '16px',
            background: '#2563eb', color: '#fff', border: 'none',
            borderRadius: '14px', fontSize: '16px', fontWeight: '700',
            textAlign: 'center', textDecoration: 'none',
            marginBottom: '12px', boxSizing: 'border-box',
            boxShadow: '0 4px 14px rgba(37,99,235,0.3)'
          }}>
          📞 Call Clinic
        </a>

        <button onClick={() => navigate('/emergency')}
          style={{
            width: '100%', padding: '14px', background: '#fff5f5',
            color: '#e53e3e', border: '1px solid #fed7d7',
            borderRadius: '14px', fontSize: '15px', fontWeight: '600',
            cursor: 'pointer', marginBottom: '12px'
          }}>
          🚨 Emergency Help
        </button>

        <button onClick={() => navigate(-1)}
          style={{
            width: '100%', padding: '14px', background: '#fff',
            color: '#4a5568', border: '1px solid #e2e8f0',
            borderRadius: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer'
          }}>
          ← Go Back
        </button>

      </div>
    </div>
  );
}