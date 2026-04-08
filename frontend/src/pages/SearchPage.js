import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function SearchPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ prescriptionId: '', patientId: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  // ─── Client-side validation ───────────────────────────────
  function validateForm() {
    const newErrors = {};

    if (!form.prescriptionId.trim()) {
      newErrors.prescriptionId = 'Prescription ID is required.';
    } else if (!/^RX-\d{4}-\d{3,6}$/i.test(form.prescriptionId.trim())) {
      newErrors.prescriptionId = 'Format must be RX-YYYY-NNN (e.g., RX-2025-001)';
    }

    if (!form.patientId.trim()) {
      newErrors.patientId = 'Patient ID is required.';
    } else if (!/^PAT-\d{3,6}$/i.test(form.patientId.trim())) {
      newErrors.patientId = 'Format must be PAT-NNNN (e.g., PAT-1001)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value.toUpperCase() }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setServerError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setServerError('');

    try {
      const res = await axios.post(
        '/api/prescriptions/search',
        { prescriptionId: form.prescriptionId.trim(), patientId: form.patientId.trim() },
        { withCredentials: true }
      );

      if (res.data.success) {
        navigate('/details', { state: { prescription: res.data.data } });
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Server error. Please try again.';
      const errType = err.response?.data?.errorType;

      if (errType === 'NotFoundError') {
        navigate('/failure', { state: { message: msg, type: 'not_found' } });
      } else {
        setServerError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 480, animation: 'fadeUp 0.5s ease' }}>
        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 14px',
            borderRadius: 100,
            background: 'rgba(0, 212, 255, 0.08)',
            border: '1px solid rgba(0, 212, 255, 0.2)',
            fontSize: '0.72rem',
            fontFamily: "'Space Mono', monospace",
            color: '#00d4ff',
            marginBottom: 20,
            letterSpacing: '0.08em',
          }}>
            STEP 1 OF 3
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 10 }}>
            Search Prescription
          </h1>
          <p style={{ color: '#a8c4dc', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Enter your Prescription ID and Patient ID to locate your record.
          </p>
        </div>

        {/* Card */}
        <div className="card">
          <form onSubmit={handleSubmit} noValidate>

            {/* Prescription ID */}
            <div className="form-group">
              <label>Prescription ID</label>
              <input
                type="text"
                name="prescriptionId"
                className={`form-control${errors.prescriptionId ? ' error' : ''}`}
                placeholder="RX-2025-001"
                value={form.prescriptionId}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.prescriptionId && (
                <span className="error-msg">⚠ {errors.prescriptionId}</span>
              )}
            </div>

            {/* Patient ID */}
            <div className="form-group">
              <label>Patient ID</label>
              <input
                type="text"
                name="patientId"
                className={`form-control${errors.patientId ? ' error' : ''}`}
                placeholder="PAT-1001"
                value={form.patientId}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors.patientId && (
                <span className="error-msg">⚠ {errors.patientId}</span>
              )}
            </div>

            {/* Server error */}
            {serverError && (
              <div style={{
                padding: '12px 16px',
                borderRadius: 10,
                background: 'rgba(255, 71, 87, 0.1)',
                border: '1px solid rgba(255, 71, 87, 0.25)',
                color: '#ff4757',
                fontSize: '0.85rem',
                marginBottom: 20,
              }}>
                ⚠ {serverError}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
            >
              {loading ? (
                <><span className="loader" /> Searching...</>
              ) : (
                <><span>🔍</span> Search Prescription</>
              )}
            </button>
          </form>

          <div className="divider" />

          {/* Hint */}
          <div style={{
            background: 'rgba(0, 212, 255, 0.04)',
            border: '1px solid rgba(0, 212, 255, 0.1)',
            borderRadius: 10,
            padding: '14px 16px',
          }}>
            <p style={{ fontSize: '0.77rem', color: '#6a8fab', lineHeight: 1.7, fontFamily: "'Space Mono', monospace" }}>
              💡 <strong style={{ color: '#a8c4dc' }}>Try these:</strong><br />
              RX-2025-001 / PAT-1001 (open)<br />
              RX-2025-002 / PAT-1002 (closed)<br />
              RX-2025-005 / PAT-1005 (open)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
