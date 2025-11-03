
// src/pages/TenantRegistration.jsx
import React, { useState } from 'react';
import './TenantRegistration.css';

export default function TenantRegistration() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    aadhaarNumber: '',
    password: '',
  });
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = e => {
    setAadhaarFile(e.target.files[0] ?? null);
  };

  // Submits user data as JSON to your backend
  async function submitTenant(values) {
    const res = await fetch('http://localhost:5000/api/tenants', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    const body = await res.json();
    if (!res.ok) throw new Error(body.message || 'Registration failed');
    return body;
  }

  // Optional: upload file separately (requires backend file endpoint with multer)
  // async function uploadAadhaarFile(file, userId) {
  //   const fd = new FormData();
  //   fd.append('aadhaar', file);
  //   // optionally include user id to link the file with the user
  //   fd.append('userId', userId);
  //   const res = await fetch('http://localhost:3001/api/tenants/upload', {
  //     method: 'POST',
  //     body: fd,
  //   });
  //   const body = await res.json();
  //   if (!res.ok) throw new Error(body.message || 'File upload failed');
  //   return body;
  // }

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    try {
      // 1) Register user (JSON)
      const result = await submitTenant(form);
      // result.id is user id returned from backend
      let uploadResult = null;

      // 2) Optionally upload the Aadhaar file if you want to save it on server
      // Note: This requires you to add a backend route that accepts multipart/form-data (multer)
      if (aadhaarFile) {
        // If you implement the server-side file upload, uncomment the line below:
        // uploadResult = await uploadAadhaarFile(aadhaarFile, result.id);
      }

      setMsg({ type: 'success', text: result.message || 'Registered successfully' });
      // clear form
      setForm({ firstName: '', lastName: '', email: '', phone: '', gender: '', aadhaarNumber: '', password: '' });
      setAadhaarFile(null);
    } catch (err) {
      setMsg({ type: 'error', text: err.message || 'Registration failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="treg-container">
      <form onSubmit={handleSubmit} className="treg-form">
        <h2 className="treg-title">Tenant Registration</h2>

        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="FirstName" required />
        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="LastName" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required type="email" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
        <select name="gender" value={form.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input name="aadhaarNumber" value={form.aadhaarNumber} onChange={handleChange} placeholder="Aadhaar Number" required />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" required type="password" />

        <label className="treg-label">
          Aadhaar Card (PDF/JPG/PNG): (optional)
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
        </label>

        <button type="submit" className="treg-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>

        {msg && (
          <div className={msg.type === 'error' ? 'treg-error' : 'treg-success'}>
            {msg.text}
          </div>
        )}
      </form>
 </div>
 );
}
