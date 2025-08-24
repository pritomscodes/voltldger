import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../components/firebase';
import Profile from '../components/Profile';
import './Navbar.css'; // Custom CSS for advanced styling

const NavbarComponent = () => {
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleCloseProfile = () => setShowProfile(false);
  const handleShowProfile = () => setShowProfile(true);

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="navbar-custom">
        <Container>
          <Navbar.Brand as={Link} to="/" className="navbar-brand">
            Electricity Monitor
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              {/* Dashboard Link */}
              <Nav.Link as={Link} to="/dashboard" className="nav-link-custom">
                Dashboard
              </Nav.Link>
              {/* Blockchain Data Link */}
              <Nav.Link as={Link} to="/blockchain" className="nav-link-custom">
                Blockchain Data
              </Nav.Link>
              {/* Payment Link */}
              <Nav.Link as={Link} to="/payment" className="nav-link-custom">
                Payment
              </Nav.Link>
              {/* Profile Dropdown */}
              <NavDropdown
                title="Profile"
                id="navbar-dropdown"
                align="end"
                className="profile-dropdown"
              >
                <NavDropdown.Item onClick={handleShowProfile}>View Profile</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Profile Modal */}
      <Profile show={showProfile} handleClose={handleCloseProfile} />
    </>
  );
};

export default NavbarComponent;
