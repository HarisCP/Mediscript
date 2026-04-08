import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PHARMACIES = ['Apollo', 'MedPlus', 'Netmeds', '1mg', 'CareFirst', 'LocalPharmacy'];

function UpdatePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const prescription = location.state?.prescription;

  const [form, setForm] = useState({
    followUpDate: prescription?.followUpDate || '',
    pharmacyPreference: prescription?.pharmacyPreference || 'LocalPharmacy',
    additionalNotes: prescription?.additionalNotes || '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  if (!prescription) {
    navigate('/search');
    return null;
  }

  // Client-side validation
  function validateForm() {
    const newErrors = {};

    if (form.followUpDate && form.followUpDate.trim() !== '') {
      const date = new Date(form.followUpDate);
      if (isNaN(date.getTime())) {
        newErrors.followUpDate = 'Invalid date format.';
      } else {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date < today) {
          newErrors.followUpDate = 'Follow-up date cannot be in the past.';
        }
      }
    }

    if (!PHARMACIES.includes(form.pharmacyPreference)) {
      newErrors.pharmacyPreference = 'Please select a valid pharmacy.';
    }

    if (form.additionalNotes.length > 500) {
      newErrors.additionalNotes = `Notes too long (${form.additionalNotes.length}/500 chars).`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setServerError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setServerError('');

    try {
      const res = await axios.put(
        `/api/prescriptions/update/${prescription.prescriptionId}`,
        {
          patientId: prescription.patientId,
          followUpDate: form.followUpDate,
          pharmacyPreference: form.pharmacyPreference,
          additionalNotes: form.additionalNotes,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        navigate('/success', { state: { prescription: res.data.data, message: res.data.message } });
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Update failed. Please try again.';
      const errType = err.response?.data?.errorType;

      if (errType === 'BusinessRuleError' || errType === 'NotFoundError') {
        navigate('/failure', {
          state: { message: msg, type: errType === 'BusinessRuleError' ? 'business_rule' : 'not_found' }
        });
      } else {
        setServerError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: '48px 24px 80px', maxWidth: 640, margin: '0 auto', animation: 'fadeUp 0.5s ease' }}>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, fontSize: '0.82rem', color: '#6a8fab' }}>
        <button onClick={() => navigate('/search')} style={{ background: 'none', border: 'none', color: '#6a8fab', cursor: 'pointer', padding: 0 }}>Search</button>
        <span>›</span>
        <button onClick={() => navigate('/details', { state: { prescription } })} style={{ background: 'none', border: 'none', color: '#6a8fab', cursor: 'pointer', padding: 0 }}>Details</button>
        <span>›</span>
        <span style={{ color: '#a8c4dc' }}>Update</span>
      </div>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 14px', borderRadius: 100,
          background: 'rgba(0, 255, 204, 0.08)', border: '1px solid rgba(0, 255, 204, 0.2)',
          fontSize: '0.72rem', fontFamily: "'Space Mono', monospace", color: '#00ffcc',
          marginBottom: 20, letterSpacing: '0.08em',
        }}>
          STEP 3 OF 3
        </div>
        <h1 style={{ fontSize: '1.7rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 10 }}>
          Update Prescription
        </h1>
        <p style={{ color: '#a8c4dc', fontSize: '0.88rem', lineHeight: 1.6 }}>
          Modifying <span style={{ fontFamily: "'Space Mono', monospace", color: '#00d4ff' }}>{prescription.prescriptionId}</span> for {prescription.patientName}.
          Only the fields below can be changed.
        </p>
      </div>

      {/* Non-editable reminder */}
      <div style={{
        padding: '14px 18px',
        borderRadius: 10,
        background: 'rgba(0, 212, 255, 0.05)',
        border: '1px solid rgba(0, 212, 255, 0.15)',
        fontSize: '0.8rem',
        color: '#a8c4dc',
        marginBottom: 28,
        lineHeight: 1.6,
      }}>
        🔒 <strong style={{ color: '#00d4ff' }}>Non-editable fields:</strong> Patient name, doctor, diagnosis, medications, issued date, and status are read-only.
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>

          {/* Follow-up Date */}
          <div className="form-group">
            <label>Follow-Up Date</label>
            <input
              type="date"
              name="followUpDate"
              className={`form-control${errors.followUpDate ? ' error' : ''}`}
              value={form.followUpDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              style={{ colorScheme: 'dark' }}
            />
            {errors.followUpDate && <span className="error-msg">⚠ {errors.followUpDate}</span>}
            <span style={{ fontSize: '0.76rem', color: '#6a8fab' }}>Leave blank to remove existing date</span>
          </div>

          {/* Pharmacy Preference */}
          <div className="form-group">
            <label>Pharmacy Preference</label>
            <select
              name="pharmacyPreference"
              className={`form-control${errors.pharmacyPreference ? ' error' : ''}`}
              value={form.pharmacyPreference}
              onChange={handleChange}
            >
              {PHARMACIES.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            {errors.pharmacyPreference && <span className="error-msg">⚠ {errors.pharmacyPreference}</span>}
          </div>

          {/* Additional Notes */}
          <div className="form-group">
            <label>Additional Notes <span style={{ color: '#6a8fab', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>({form.additionalNotes.length}/500)</span></label>
            <textarea
              name="additionalNotes"
              className={`form-control${errors.additionalNotes ? ' error' : ''}`}
              value={form.additionalNotes}
              onChange={handleChange}
              rows={4}
              placeholder="Enter any additional notes..."
              maxLength={500}
              style={{ resize: 'vertical', minHeight: 100 }}
            />
            {errors.additionalNotes && <span className="error-msg">⚠ {errors.additionalNotes}</span>}
          </div>

          {serverError && (
            <div style={{
              padding: '12px 16px', borderRadius: 10,
              background: 'rgba(255, 71, 87, 0.1)', border: '1px solid rgba(255, 71, 87, 0.25)',
              color: '#ff4757', fontSize: '0.85rem', marginBottom: 20,
            }}>
              ⚠ {serverError}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/details', { state: { prescription } })}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
              style={{ flex: 2, justifyContent: 'center' }}
            >
              {loading ? (
                <><span className="loader" /> Updating...</>
              ) : (
                <>✅ Save Changes</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdatePage;
