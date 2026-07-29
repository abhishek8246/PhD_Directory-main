// src/admin/PhDEdit.jsx
import React, { useState, useEffect } from 'react';
import phdData from '../data/phdData'; // static data
import '../styles.css';

function PhDEdit() {
  const [entries, setEntries] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    regNumber: '',
    department: '',
    yearAdmitted: '',
    yearGraduated: '',
    supervisor: '',
    topic: '',
    image: '',
  });

  // Load static + dynamic data
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('phdEntries')) || [];
    const combined = [...phdData, ...storedData];
    setEntries(combined);
  }, []);

  // Set selected data in form
  const handleSelect = (id) => {
    setSelectedId(id);
    const selected = entries.find((entry) => entry.regNumber === id);
    if (selected) {
      setFormData({ ...selected });
    }
  };

  // Update localStorage entry
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent editing static data
    if (phdData.some((entry) => entry.regNumber === selectedId)) {
      alert("Static data can't be edited.");
      return;
    }

    const updatedEntries = JSON.parse(localStorage.getItem('phdEntries')).map((entry) =>
      entry.regNumber === selectedId ? formData : entry
    );
    localStorage.setItem('phdEntries', JSON.stringify(updatedEntries));
    alert('PhD record updated successfully!');
    window.dispatchEvent(new Event('phdDataChanged'))
  };

  return (
    <div className="admin-form-container">
      <h3>Edit Existing PhD Record</h3>

      <select className="form-select" value={selectedId} onChange={(e) => handleSelect(e.target.value)}>
        <option value="">Select a record</option>
        {entries.map((entry) => (
          <option key={entry.regNumber} value={entry.regNumber}>
            {entry.name} - {entry.regNumber}
          </option>
        ))}
      </select>

      {selectedId && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" value={formData.name} required onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <input type="text" placeholder="Reg. Number" value={formData.regNumber} required disabled />
          <input type="text" placeholder="Department" value={formData.department} required onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
          <input type="number" placeholder="Year Admitted" value={formData.yearAdmitted} required onChange={(e) => setFormData({ ...formData, yearAdmitted: e.target.value })} />
          <input type="number" placeholder="Year Graduated" value={formData.yearGraduated} required onChange={(e) => setFormData({ ...formData, yearGraduated: e.target.value })} />
          <input type="text" placeholder="Supervisor" value={formData.supervisor} required onChange={(e) => setFormData({ ...formData, supervisor: e.target.value })} />
          <input type="text" placeholder="Topic" value={formData.topic} required onChange={(e) => setFormData({ ...formData, topic: e.target.value })} />
          <input type="text" placeholder="Image URL" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} />
          <button type="submit" className="btn btn-warning">Update</button>
        </form>
      )}
    </div>
  );
}

export default PhDEdit;
