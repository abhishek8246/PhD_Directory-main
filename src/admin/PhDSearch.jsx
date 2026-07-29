import React, { useState, useEffect } from 'react';
import phdData from '../data/phdData';

const PhDSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [allPhDs, setAllPhDs] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('phdEntries')) || [];
    setAllPhDs([...phdData, ...stored]);
  }, []);

  const handleSearch = () => {
    const filtered = allPhDs.filter(phd =>
      phd.name.toLowerCase().includes(query.toLowerCase()) ||
      phd.registrationNumber.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="admin-form">
      <h3>Search PhD Records</h3>
      <input
        type="text"
        placeholder="Search by Name or Reg. Number"
        className="form-control mb-2"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="btn btn-dark mb-3" onClick={handleSearch}>Search</button>

      {results.map((phd, idx) => (
        <div key={idx} className="record-box">
          <p><strong>{phd.name}</strong> ({phd.registrationNumber})</p>
          <p>{phd.department}</p>
        </div>
      ))}
    </div>
  );
};

export default PhDSearch;
