import React, { useState } from 'react';
import './LandlordRegistration.css';

export default function LandlordRegistration() {

  const [formData, setFormData] = useState({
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setAadhaarFile(e.target.files[0] ?? null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    try {
      // const fd = new FormData();
      
      // Object.entries(formData).forEach(([key, value]) => {
      //   fd.append(key, value);
      // });
      // if (aadhaarFile) fd.append("aadhaarFile", aadhaarFile);
      // console.log(formData.firstName);

      const res = await fetch("http://localhost:5000/api/landlord", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      setMsg({ type: 'success', text: result.message });
      setFormData({ firstName: '', lastName: '', email: '', phone: '', gender: '', aadhaarNumber: '', password: '' });
      setAadhaarFile(null);

    } catch (err) {
      setMsg({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="treg-container">
      <form onSubmit={handleSubmit} className="treg-form">
        <h2 className="treg-title">Landlord Registration</h2>

        <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" required />
        <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" required />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required type="email" />
        <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" required />
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleChange} placeholder="Aadhaar Number" required />
        <input name="password" value={formData.password} onChange={handleChange} placeholder="Password" required type="password" />

        <label className="treg-label">
          Aadhaar Card (PDF/JPG/PNG) (optional)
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
