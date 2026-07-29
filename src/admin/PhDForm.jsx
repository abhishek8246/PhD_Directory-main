import React, { useState, useEffect } from 'react';

function PhDForm({ isEdit = false, existingData = null }) {
  const [formData, setFormData] = useState({
    name: '',
    regNo: '',
    department: '',
    yearAdmitted: '',
    yearGraduated: '',
    supervisor: '',
    topic: '',
    imageUrl: '',
  });

  useEffect(() => {
    if (isEdit && existingData) {
      setFormData(existingData);
    }
  }, [isEdit, existingData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existing = JSON.parse(localStorage.getItem('phdEntries')) || [];

    if (isEdit) {
      const updated = existing.map((entry) =>
        entry.regNo === formData.regNo ? formData : entry
      );
      localStorage.setItem('phdEntries', JSON.stringify(updated));
      alert('Record updated successfully!');
    } else {
      const updated = [...existing, formData];
      localStorage.setItem('phdEntries', JSON.stringify(updated));
      alert('Record added successfully!');
    }

    // ✅ Refresh homepage to reflect changes
    window.location.reload();
  };

  return (
    <div>
      <h4 className="section-heading">{isEdit ? 'Edit PhD Record' : 'Add New PhD Record'}</h4>
      <form onSubmit={handleSubmit}>
        <div className="row">
          {[
            { label: 'Name', name: 'name' },
            { label: 'Reg No', name: 'regNo' },
            { label: 'Department', name: 'department' },
            { label: 'Year Admitted', name: 'yearAdmitted' },
            { label: 'Year Graduated', name: 'yearGraduated' },
            { label: 'Supervisor', name: 'supervisor' },
            { label: 'Topic', name: 'topic' },
            { label: 'Image URL', name: 'imageUrl' },
          ].map(({ label, name }) => (
            <div className="col-md-6 mb-3" key={name}>
              <label>{label}</label>
              <input
                type="text"
                name={name}
                className="form-control"
                value={formData[name]}
                onChange={handleChange}
                required
                disabled={isEdit && name === 'regNo'} // Make regNo uneditable in edit mode
              />
            </div>
          ))}
        </div>
        <button className="btn btn-maroon mt-3" type="submit">
          {isEdit ? 'Update Record' : 'Add Record'}
        </button>
      </form>
    </div>
  );
}

export default PhDForm;
