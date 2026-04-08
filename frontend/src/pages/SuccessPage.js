import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { prescription, message } = location.state || {};

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 520, textAlign: 'center', animation: 'fadeUp 0.6s ease' }}>

        {/* Success icon */}
        <div style={{
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,230,118,0.15) 0%, transparent 70%)',
          border: '2px solid rgba(0, 230, 118, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.8rem',
          margin: '0 auto 28px',
          animation: 'pulse 2s ease infinite',
        }}>
          ✅
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '5px 14px',
          borderRadius: 100,
          background: 'rgba(0, 230, 118, 0.1)',
          border: '1px solid rgba(0, 230, 118, 0.25)',
          fontSize: '0.72rem',
          fontFamily: "'Space Mono', monospace",
          color: '#00e676',
          marginBottom: 20,
          letterSpacing: '0.08em',
        }}>
          OPERATION SUCCESSFUL
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 12 }}>
          Prescription Updated!
        </h1>
        <p style={{ color: '#a8c4dc', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 36 }}>
          {message || 'Your prescription has been updated successfully.'}
        </p>

        {/* Summary card */}
        {prescription && (
          <div className="card" style={{ textAlign: 'left', marginBottom: 32 }}>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#00e676', marginBottom: 16 }}>
              Updated Details
            </h3>
            {[
              ['Prescription ID', prescription.prescriptionId],
              ['Patient', prescription.patientName],
              ['Follow-Up Date', prescription.followUpDate || 'Not set'],
              ['Pharmacy', prescription.pharmacyPreference],
              ['Status', prescription.status.toUpperCase()],
            ].map(([k, v]) => (
              <div key={k} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid #1e3a5f',
                fontSize: '0.85rem',
              }}>
                <span style={{ color: '#6a8fab', fontSize: '0.78rem' }}>{k}</span>
                <span style={{ fontFamily: "'Space Mono', monospace" }}>{v}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={() => navigate('/search')}>
            🔍 New Search
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            🏠 Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default SuccessPage;
