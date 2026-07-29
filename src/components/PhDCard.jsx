import React from 'react';
import { Card } from 'react-bootstrap';

function PhDCard({ phd, onKnowMore }) {
  if (!phd) return null;

  return (
    <Card className="phd-card p-3 shadow-sm text-center">
      <Card className="mb-3 inner-card">
        <Card.Img
          variant="top"
          src={phd.image || '/assets/default.jpg'}
          alt={phd.name}
          style={{ height: '250px', objectFit: 'cover', backgroundColor: '#f8f8f8' }}
        />
      </Card>

      <Card.Body>
        <h5 className="mb-2">{phd.name}</h5>
        <div className="phd-field"><strong>Reg No:</strong> {phd.regNo}</div>
        <div className="phd-field"><strong>Research Area:</strong> {phd.topic}</div>

        <button className="read-more-btn mt-2" onClick={onKnowMore}>
          Read More <span>&rarr;</span>
        </button>
      </Card.Body>
    </Card>
  );
}

export default PhDCard;