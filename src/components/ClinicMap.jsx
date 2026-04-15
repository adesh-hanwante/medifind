import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon bug in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom red icon for user location
const userIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Custom green icon for clinics
const clinicIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Custom orange icon for emergency
const emergencyIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

export default function ClinicMap({
  clinics = [],
  userLocation = null,
  isEmergency = false,
}) {
  const defaultCenter = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [21.1458, 79.0882]; // Nagpur center

  return (
    <div
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid #e2e8f0',
      }}
    >
      <MapContainer
        center={defaultCenter}
        zoom={13}
        style={{ height: '380px', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* User location marker */}
        {userLocation && (
          <>
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>
                <div style={{ textAlign: 'center', padding: '4px' }}>
                  <strong style={{ color: '#e53e3e' }}>📍 Your Location</strong>
                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: '12px',
                      color: '#718096',
                    }}
                  >
                    You are here
                  </p>
                </div>
              </Popup>
            </Marker>

            {/* Radius circle */}
            <Circle
              center={[userLocation.lat, userLocation.lng]}
              radius={2000}
              pathOptions={{
                color: '#2563eb',
                fillColor: '#2563eb',
                fillOpacity: 0.05,
                weight: 1,
              }}
            />
          </>
        )}

        {/* Clinic markers */}
        {clinics.map((clinic, i) => (
          <Marker
            key={i}
            position={[clinic.lat, clinic.lng]}
            icon={isEmergency ? emergencyIcon : clinicIcon}
          >
            <Popup>
              <div style={{ minWidth: '180px', padding: '4px' }}>
                <strong style={{ fontSize: '14px', color: '#1a202c' }}>
                  {clinic.name}
                </strong>

                <p style={{ margin: '4px 0', fontSize: '12px', color: '#3182ce' }}>
                  {clinic.specialization || 'Emergency Hospital'}
                </p>

                <p style={{ margin: '4px 0', fontSize: '12px', color: '#718096' }}>
                  📍 {clinic.address}
                </p>

                {clinic.fee && (
                  <p
                    style={{
                      margin: '4px 0',
                      fontSize: '12px',
                      color: '#059669',
                      fontWeight: '600',
                    }}
                  >
                    💰 ₹{clinic.fee} consultation
                  </p>
                )}

                {clinic.phone && (
                  <a
                    href={`tel:${clinic.phone}`}
                    style={{
                      display: 'block',
                      marginTop: '8px',
                      padding: '6px',
                      background: '#2563eb',
                      color: '#fff',
                      borderRadius: '6px',
                      textAlign: 'center',
                      fontSize: '12px',
                      fontWeight: '600',
                      textDecoration: 'none',
                    }}
                  >
                    📞 Call Now
                  </a>
                )}

                {clinic.contact && (
                  <a
                    href={`tel:${clinic.contact}`}
                    style={{
                      display: 'block',
                      marginTop: '8px',
                      padding: '6px',
                      background: '#e53e3e',
                      color: '#fff',
                      borderRadius: '6px',
                      textAlign: 'center',
                      fontSize: '12px',
                      fontWeight: '600',
                      textDecoration: 'none',
                    }}
                  >
                    🚨 Emergency: {clinic.contact}
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}