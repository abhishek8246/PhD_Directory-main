import React, { useState, useEffect } from 'react';

function PhDDelete() {
  const [entries, setEntries] = useState([]);
  const [selectedRegNo, setSelectedRegNo] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('phdEntries');
    if (stored) {
      setEntries(JSON.parse(stored));
    }
  }, []);

  const handleDelete = () => {
    if (!selectedRegNo) return;

    const updatedEntries = entries.filter(entry => entry.registrationNumber !== selectedRegNo);
    localStorage.setItem('phdEntries', JSON.stringify(updatedEntries));
    alert('PhD entry deleted successfully.');
window.dispatchEvent(new Event('phdDataChanged'));

    // Reload the page to reflect the changes
    window.location.reload();
  };

  return (
    <div className="container mt-4">
      <h3>Delete Existing PhD Record</h3>
      <select
        className="form-control mb-3"
        value={selectedRegNo}
        onChange={(e) => setSelectedRegNo(e.target.value)}
      >
        <option value="">Select PhD Record to Delete</option>
        {entries.map(entry => (
          <option key={entry.registrationNumber} value={entry.registrationNumber}>
            {entry.name} ({entry.registrationNumber})
          </option>
        ))}
      </select>
      <button className="btn btn-danger" onClick={handleDelete}>
        Delete Selected Record
      </button>
    </div>
  );
}

export default PhDDelete;
