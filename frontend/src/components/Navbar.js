import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/search', label: 'Search Rx' },
  ];

  return (
    <nav style={{
      background: 'rgba(10, 15, 30, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid #1e3a5f',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: '0 24px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #00d4ff, #0099cc)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
          }}>⚕️</div>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontWeight: 700,
            fontSize: '1.1rem',
            color: '#e8f4fd',
            letterSpacing: '-0.02em',
          }}>
            Medi<span style={{ color: '#00d4ff' }}>Script</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: 4 }}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                padding: '8px 18px',
                borderRadius: 8,
                textDecoration: 'none',
                fontSize: '0.88rem',
                fontWeight: 500,
                color: location.pathname === link.path ? '#00d4ff' : '#a8c4dc',
                background: location.pathname === link.path
                  ? 'rgba(0, 212, 255, 0.1)'
                  : 'transparent',
                border: location.pathname === link.path
                  ? '1px solid rgba(0, 212, 255, 0.2)'
                  : '1px solid transparent',
                transition: 'all 0.2s ease',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
