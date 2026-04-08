import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function DetailsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const prescription = location.state?.prescription;

  if (!prescription) {
    navigate('/search');
    return null;
  }

  const statusClass = {
    open: 'badge-open',
    closed: 'badge-closed',
    dispensed: 'badge-dispensed',
    expired: 'badge-expired',
  }[prescription.status] || 'badge-expired';

  const canEdit = prescription.status === 'open';

  function InfoRow({ label, value }) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '12px 0',
        borderBottom: '1px solid #1e3a5f',
        gap: 16,
      }}>
        <span style={{ fontSize: '0.78rem', color: '#6a8fab', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, flexShrink: 0 }}>
          {label}
        </span>
        <span style={{ fontSize: '0.9rem', color: '#e8f4fd', textAlign: 'right', fontFamily: "'Space Mono', monospace" }}>
          {value || '—'}
        </span>
      </div>
    );
  }

  return (
    <div style={{ padding: '48px 24px 80px', maxWidth: 760, margin: '0 auto', animation: 'fadeUp 0.5s ease' }}>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, fontSize: '0.82rem', color: '#6a8fab' }}>
        <button onClick={() => navigate('/search')} style={{ background: 'none', border: 'none', color: '#6a8fab', cursor: 'pointer', padding: 0 }}>
          Search
        </button>
        <span>›</span>
        <span style={{ color: '#a8c4dc' }}>Prescription Details</span>
      </div>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.03em', fontFamily: "'Space Mono', monospace" }}>
              {prescription.prescriptionId}
            </h1>
            <span className={`badge ${statusClass}`}>
              {prescription.status === 'open' ? '● ' : ''}{prescription.status.toUpperCase()}
            </span>
          </div>
          <p style={{ color: '#a8c4dc', fontSize: '0.88rem' }}>
            Issued on {prescription.issuedDate} via {prescription.consultationType} consultation
          </p>
        </div>

        {canEdit ? (
          <button
            className="btn btn-primary"
            onClick={() => navigate('/update', { state: { prescription } })}
          >
            ✏️ Edit Prescription
          </button>
        ) : (
          <div style={{
            padding: '8px 16px',
            borderRadius: 10,
            background: 'rgba(255, 71, 87, 0.1)',
            border: '1px solid rgba(255, 71, 87, 0.2)',
            fontSize: '0.8rem',
            color: '#ff4757',
          }}>
            🔒 Read-only — status is "{prescription.status}"
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>

        {/* Patient Info */}
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#00d4ff', marginBottom: 16 }}>
            👤 Patient Information
          </h2>
          <InfoRow label="Name" value={prescription.patientName} />
          <InfoRow label="Patient ID" value={prescription.patientId} />
          <InfoRow label="Doctor" value={prescription.doctorName} />
          <InfoRow label="Diagnosis" value={prescription.diagnosis} />
        </div>

        {/* Editable Fields */}
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#00ffcc', marginBottom: 16 }}>
            ✏️ Editable Details
          </h2>
          <InfoRow label="Follow-up Date" value={prescription.followUpDate || 'Not set'} />
          <InfoRow label="Pharmacy" value={prescription.pharmacyPreference} />
          <div style={{ padding: '12px 0' }}>
            <span style={{ fontSize: '0.78rem', color: '#6a8fab', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, display: 'block', marginBottom: 8 }}>Notes</span>
            <p style={{ fontSize: '0.85rem', color: '#e8f4fd', lineHeight: 1.6 }}>{prescription.additionalNotes || '—'}</p>
          </div>
        </div>
      </div>

      {/* Medications */}
      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h2 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#ffb300', marginBottom: 20 }}>
          💊 Medications Prescribed
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {prescription.medications.map((med, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '14px 20px',
              borderRadius: 10,
              background: '#0d1526',
              border: '1px solid #1e3a5f',
            }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: 'rgba(255, 179, 0, 0.1)',
                border: '1px solid rgba(255, 179, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{med.name}</p>
                <p style={{ fontSize: '0.78rem', color: '#6a8fab', fontFamily: "'Space Mono', monospace" }}>
                  {med.dosage} · {med.frequency}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Business rule notice */}
      {!canEdit && (
        <div style={{
          padding: '16px 20px',
          borderRadius: 12,
          background: 'rgba(255, 71, 87, 0.06)',
          border: '1px solid rgba(255, 71, 87, 0.18)',
          fontSize: '0.85rem',
          color: '#a8c4dc',
          lineHeight: 1.6,
        }}>
          <strong style={{ color: '#ff4757' }}>⚠ Update Restricted:</strong> This prescription has status "{prescription.status}".
          Only prescriptions with <strong>"open"</strong> status can be modified as per the business rules.
        </div>
      )}

      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        <button className="btn btn-secondary" onClick={() => navigate('/search')}>
          ← New Search
        </button>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => navigate('/update', { state: { prescription } })}>
            ✏️ Update Prescription
          </button>
        )}
      </div>
    </div>
  );
}

export default DetailsPage;
