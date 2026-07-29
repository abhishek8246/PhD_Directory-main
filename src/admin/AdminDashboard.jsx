import React, { useState } from 'react';
import Sidebar from './Sidebar';
import PhDForm from './PhDForm';
import PhDSearch from './PhDSearch';
import PhDEdit from './PhDEdit';
import PhDDelete from './PhDDelete';
import './admin.css';

function AdminDashboard() {
  const [selectedOption, setSelectedOption] = useState('add');

  return (
    <div className="dashboard-container">
      <Sidebar onSelect={setSelectedOption} />
      <div className="dashboard-main">
        <h2 className="dashboard-title">PhD Admin Dashboard</h2>
        {selectedOption === 'add' && <PhDForm />}
        {selectedOption === 'search' && <PhDSearch />}
        {selectedOption === 'update' && <PhDEdit />}
        {selectedOption === 'delete' && <PhDDelete />}
      </div>
    </div>
  );
}

export default AdminDashboard;
