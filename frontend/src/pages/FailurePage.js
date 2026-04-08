import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function FailurePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { message, type } = location.state || {};

  const isBusinessRule = type === 'business_rule';

  const config = {
    icon: isBusinessRule ? '🔒' : '❌',
    title: isBusinessRule ? 'Update Not Permitted' : 'Record Not Found',
    color: isBusinessRule ? '#ffb300' : '#ff4757',
    bgColor: isBusinessRule ? 'rgba(255,179,0,0.12)' : 'rgba(255,71,87,0.12)',
    borderColor: isBusinessRule ? 'rgba(255,179,0,0.25)' : 'rgba(255,71,87,0.25)',
    tag: isBusinessRule ? 'BUSINESS RULE VIOLATION' : 'RECORD NOT FOUND',
    tagBg: isBusinessRule ? 'rgba(255,179,0,0.1)' : 'rgba(255,71,87,0.1)',
    tagBorder: isBusinessRule ? 'rgba(255,179,0,0.25)' : 'rgba(255,71,87,0.25)',
    hint: isBusinessRule
      ? 'Only prescriptions with status "open" can be modified. Closed, dispensed, or expired records are protected.'
      : 'Ensure both Prescription ID and Patient ID are correct. IDs are case-insensitive.',
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 520, textAlign: 'center', animation: 'fadeUp 0.6s ease' }}>

        {/* Icon */}
        <div style={{
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: config.bgColor,
          border: `2px solid ${config.borderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.8rem',
          margin: '0 auto 28px',
        }}>
          {config.icon}
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '5px 14px',
          borderRadius: 100,
          background: config.tagBg,
          border: `1px solid ${config.tagBorder}`,
          fontSize: '0.72rem',
          fontFamily: "'Space Mono', monospace",
          color: config.color,
          marginBottom: 20,
          letterSpacing: '0.08em',
        }}>
          {config.tag}
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 12 }}>
          {config.title}
        </h1>

        {message && (
          <div style={{
            padding: '16px 20px',
            borderRadius: 12,
            background: config.bgColor,
            border: `1px solid ${config.borderColor}`,
            color: '#e8f4fd',
            fontSize: '0.9rem',
            lineHeight: 1.6,
            marginBottom: 24,
            textAlign: 'left',
          }}>
            {message}
          </div>
        )}

        {/* Hint box */}
        <div style={{
          padding: '16px 20px',
          borderRadius: 12,
          background: 'rgba(0, 212, 255, 0.05)',
          border: '1px solid rgba(0, 212, 255, 0.15)',
          color: '#a8c4dc',
          fontSize: '0.83rem',
          lineHeight: 1.7,
          marginBottom: 36,
          textAlign: 'left',
        }}>
          <strong style={{ color: '#00d4ff' }}>💡 Hint:</strong> {config.hint}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/search')}>
            🔍 Try Another Search
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            🏠 Home
          </button>
        </div>

        {/* Business rule explanation */}
        {isBusinessRule && (
          <div style={{
            marginTop: 32,
            padding: '20px',
            borderRadius: 12,
            background: '#0d1526',
            border: '1px solid #1e3a5f',
            textAlign: 'left',
          }}>
            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6a8fab', marginBottom: 14 }}>
              📋 Prescription Status Reference
            </h3>
            {[
              { status: 'Open', color: '#00e676', desc: 'Active prescription — updates allowed' },
              { status: 'Closed', color: '#ff4757', desc: 'Prescription closed — no updates' },
              { status: 'Dispensed', color: '#ffb300', desc: 'Medications dispensed — no updates' },
              { status: 'Expired', color: '#6a8fab', desc: 'Prescription expired — no updates' },
            ].map(item => (
              <div key={item.status} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 0',
                borderBottom: '1px solid #1e3a5f',
                fontSize: '0.82rem',
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: item.color, flexShrink: 0,
                }} />
                <strong style={{ color: item.color, minWidth: 80 }}>{item.status}</strong>
                <span style={{ color: '#6a8fab' }}>{item.desc}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FailurePage;
