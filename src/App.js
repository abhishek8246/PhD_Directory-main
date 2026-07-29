import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { Routes, Route } from 'react-router-dom';
import phdData from './data/phdData';
import PhDCard from './components/PhDCard';
import PhDModal from './components/PhDModal';
import Header from './components/Header';
import AppNavbar from './components/Navbar';

import './styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';

function HomePage() {
  const [filters, setFilters] = useState({
    department: '',
    yearAdmitted: '',
    yearGraduated: '',
  });

  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedPhD, setSelectedPhD] = useState(null);
  const [allPhDs, setAllPhDs] = useState([]);

  // ⬇️ Initial load from static + localStorage
  useEffect(() => {
  const updateAllPhDs = () => {
    const localData = JSON.parse(localStorage.getItem('phdEntries')) || [];
    setAllPhDs([...phdData, ...localData]);
  };

  // Initial load
  updateAllPhDs();

  // Listen to localStorage updates from other tabs
  const handleStorageChange = () => {
    updateAllPhDs();
  };

  window.addEventListener('storage', handleStorageChange);

  // Optional: Custom event to force refresh within same tab
  window.addEventListener('phdDataChanged', updateAllPhDs);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
    window.removeEventListener('phdDataChanged', updateAllPhDs);
  };
}, []);


  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  const filteredData = allPhDs
    .filter((phd) => {
      const matchesDepartment =
        !filters.department ||
        (phd.department &&
          phd.department.toLowerCase() === filters.department.toLowerCase());

      const matchesAdmitted =
        !filters.yearAdmitted || String(phd.yearAdmitted) === filters.yearAdmitted;

      const matchesGraduated =
        !filters.yearGraduated || String(phd.yearGraduated) === filters.yearGraduated;

      return matchesDepartment && matchesAdmitted && matchesGraduated;
    })
    .sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  return (
    <>
      <Header />
      <AppNavbar />
      <Container className="mt-5">
        <h2
          className="text-center mb-4"
          style={{ color: '#800000', fontFamily: 'Poppins, sans-serif' }}
        >
          PhD Directory
        </h2>

        <Row className="mb-4">
          <Col md={3}>
            <Form.Group>
              <Form.Label>Department</Form.Label>
              <Form.Select
                name="department"
                value={filters.department}
                onChange={handleFilterChange}
              >
                <option value="">All</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
                <option value="Chemical Engineering">Chemical Engineering</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>Year Admitted</Form.Label>
              <Form.Select
                name="yearAdmitted"
                value={filters.yearAdmitted}
                onChange={handleFilterChange}
              >
                <option value="">All</option>
                <option value="2018">2018</option>
                <option value="2019">2019</option>
                <option value="2020">2020</option>
                <option value="2021">2021</option>
                <option value="2022">2022</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>Year Graduated</Form.Label>
              <Form.Select
                name="yearGraduated"
                value={filters.yearGraduated}
                onChange={handleFilterChange}
              >
                <option value="">All</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
                <option value="2024">2024</option>
                <option value="2025">2025</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>Sort by Name</Form.Label>
              <Form.Select value={sortOrder} onChange={handleSortChange}>
                <option value="asc">A – Z</option>
                <option value="desc">Z – A</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          {filteredData.length > 0 ? (
            filteredData.map((phd, index) => (
              <Col
                key={index}
                xs={12}
                sm={6}
                md={4}
                lg={3}
                className="d-flex justify-content-center mb-4"
              >
                <PhDCard phd={phd} onKnowMore={() => setSelectedPhD(phd)} />
              </Col>
            ))
          ) : (
            <Col>
              <p className="text-center">No results found.</p>
            </Col>
          )}
        </Row>

        <PhDModal
          show={selectedPhD !== null}
          handleClose={() => setSelectedPhD(null)}
          phd={selectedPhD}
        />
      </Container>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
