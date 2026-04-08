import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  const features = [
    { icon: '🔍', title: 'Search Records', desc: 'Find your prescription using Prescription ID and Patient ID' },
    { icon: '📋', title: 'View Details', desc: 'Access your complete prescription with medications and dosage' },
    { icon: '✏️', title: 'Update Fields', desc: 'Modify follow-up date and pharmacy preference when prescription is open' },
    { icon: '🔒', title: 'Business Rules', desc: 'Updates restricted to open prescriptions — closed records are protected' },
  ];

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      {/* Hero */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background circles */}
        <div style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ textAlign: 'center', maxWidth: 640, position: 'relative', animation: 'fadeUp 0.6s ease forwards' }}>
          {/* Tag */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            borderRadius: 100,
            background: 'rgba(0, 212, 255, 0.08)',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            fontSize: '0.78rem',
            fontFamily: "'Space Mono', monospace",
            color: '#00d4ff',
            marginBottom: 28,
            letterSpacing: '0.06em',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00d4ff', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            TELEMEDICINE PRESCRIPTION PORTAL
          </div>

          <h1 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: 20,
            letterSpacing: '-0.03em',
          }}>
            Your Prescriptions,<br />
            <span style={{
              background: 'linear-gradient(135deg, #00d4ff, #00ffcc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Managed Digitally
            </span>
          </h1>

          <p style={{
            fontSize: '1.05rem',
            color: '#a8c4dc',
            lineHeight: 1.7,
            marginBottom: 40,
          }}>
            Search, view, and update your telemedicine prescription records securely.
            Manage follow-up dates and pharmacy preferences with ease.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/search')}>
              <span>🔍</span> Search Prescription
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/search')}>
              Learn How It Works →
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div style={{
        padding: '0 24px 80px',
        maxWidth: 960,
        margin: '0 auto',
        width: '100%',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
        }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{
              padding: '24px',
              animation: `fadeUp 0.5s ease ${i * 0.1}s both`,
              transition: 'border-color 0.2s ease, transform 0.2s ease',
              cursor: 'default',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#2a4f80';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1e3a5f';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: '0.82rem', color: '#6a8fab', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sample records info bar */}
      <div style={{
        background: '#0d1526',
        borderTop: '1px solid #1e3a5f',
        padding: '20px 24px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '0.82rem', color: '#6a8fab', fontFamily: "'Space Mono', monospace" }}>
          Sample IDs to try: &nbsp;
          <span style={{ color: '#00d4ff' }}>RX-2025-001</span> + <span style={{ color: '#00d4ff' }}>PAT-1001</span>
          &nbsp;|&nbsp;
          <span style={{ color: '#00d4ff' }}>RX-2025-003</span> + <span style={{ color: '#00d4ff' }}>PAT-1003</span>
          &nbsp;|&nbsp;
          <span style={{ color: '#00d4ff' }}>RX-2025-005</span> + <span style={{ color: '#00d4ff' }}>PAT-1005</span>
        </p>
      </div>
    </div>
  );
}

export default HomePage;
