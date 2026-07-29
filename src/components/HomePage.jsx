import React, { useState, useEffect } from 'react'; // ✅ Make sure useEffect is imported

function HomePage() {
  const [filters, setFilters] = useState({
    department: '',
    yearAdmitted: '',
    yearGraduated: '',
  });

  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedPhD, setSelectedPhD] = useState(null);
  const [allData, setAllData] = useState([]); // ✅ This holds phdData + localStorage data

  // ✅ Load from phdData + localStorage
  useEffect(() => {
    const localData = JSON.parse(localStorage.getItem('phdData')) || [];
    setAllData([...phdData, ...localData]);
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  const filteredData = allData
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

        {/* Filters */}
        <Row className="mb-4">
          {/* ... (your filter and sort controls remain the same) */}
        </Row>

        {/* Cards */}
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

        {/* Modal */}
        <PhDModal
          show={selectedPhD !== null}
          handleClose={() => setSelectedPhD(null)}
          phd={selectedPhD}
        />
      </Container>
    </>
  );
}
