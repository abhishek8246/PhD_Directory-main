import React from 'react';
import '../styles.css';
import logo from '../assets/nitjsr.png';

const Header = () => {
  return (
    <header className="portal-header d-flex align-items-center p-2">
       <img src={logo}  alt="NIT Jamshedpur Logo" className="logo-img me-3" />
      <div className="institute-text">
        <h6 className="hindi-text">राष्ट्रीय प्रौद्योगिकी संस्थान जमशेदपुर</h6>
        <h4 className="english-text">NATIONAL INSTITUTE OF TECHNOLOGY JAMSHEDPUR</h4>
      </div>
    </header>
  );
};

export default Header;