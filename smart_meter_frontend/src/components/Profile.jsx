import React, { useEffect, useState } from 'react';
import { Modal, Button, Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { auth, db } from '../components/firebase'; // Import 'db' from firebase.jsx
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion'; // For animations

const Profile = ({ show, handleClose }) => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      setError('');
      try {
        const user = auth.currentUser;
        if (user) {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            setError('No user data found.');
          }
        } else {
          setError('No authenticated user found.');
        }
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    };

    if (show) {
      fetchUserData();
    }
  }, [show]);

  const handleLogout = () => {
    auth
      .signOut()
      .then(() => {
        navigate('/login');
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Modal show={show} onHide={handleClose} centered className="profile-modal">
        <Modal.Header closeButton>
          <Modal.Title>User Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <div className="text-center">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          ) : error ? (
            <Alert variant="danger">{error}</Alert>
          ) : (
            <Container>
              <Row className="mb-3">
                <Col sm={4}><strong>First Name:</strong></Col>
                <Col sm={8}>{userData.firstName}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4}><strong>Last Name:</strong></Col>
                <Col sm={8}>{userData.lastName}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4}><strong>NID Number:</strong></Col>
                <Col sm={8}>{userData.nidNumber}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4}><strong>Phone Number:</strong></Col>
                <Col sm={8}>{userData.phoneNumber}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4}><strong>Email:</strong></Col>
                <Col sm={8}>{userData.email}</Col>
              </Row>
              <Row className="mb-3">
                <Col sm={4}><strong>Address:</strong></Col>
                <Col sm={8}>{userData.address}</Col>
              </Row>
            </Container>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </Modal.Footer>
      </Modal>
    </motion.div>
  );
};

export default Profile;
