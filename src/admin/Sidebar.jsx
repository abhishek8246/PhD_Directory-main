
import React from 'react';
import './admin.css';

function Sidebar({ onSelect }) {
  return (
    <div className="sidebar">
      <h4 className="sidebar-title">Admin Panel</h4>
      <ul className="sidebar-menu">
        <li onClick={() => onSelect('add')}>Add New Record</li>
        <li onClick={() => onSelect('search')}>Search Existing</li>
        <li onClick={() => onSelect('update')}>Update Existing</li>
        <li onClick={() => onSelect('delete')}>Delete Existing</li>
      </ul>
    </div>
  );
}

export default Sidebar;
