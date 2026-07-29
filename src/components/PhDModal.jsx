import React from 'react';
import { Modal, Button } from 'react-bootstrap';

function PhDModal({ show, handleClose, phd }) {
  if (!phd) return null;

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{phd.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
       <img
  src={phd.image || '/assets/default.jpg'}
  alt={phd.name}
  style={{
    width: '100%',
    height: '250px',
    objectFit: 'contain',
    marginBottom: '15px',
    backgroundColor: '#f0f0f0',
  }}
/>

        <p><strong>Supervisor:</strong> {phd.supervisor}</p>
        <p><strong>Category:</strong> {phd.category}</p>
        <p><strong>Registration Number:</strong> {phd.regNo}</p>
        <p><strong>Research Area:</strong> {phd.topic}</p>
        <p><strong>Department:</strong> {phd.department}</p>
        <p><strong>Year Admitted:</strong> {phd.yearAdmitted}</p>
        <p><strong>Year Graduated:</strong> {phd.yearGraduated}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default PhDModal;