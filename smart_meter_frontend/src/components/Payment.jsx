import React from 'react';
import { Container, Row, Col, Table, Card, Button, Alert, Form, InputGroup } from 'react-bootstrap';
import { FaSearch, FaMoneyBillWave, FaCreditCard, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import './Payment.css';

const Payment = () => {
  // Placeholder data for payment history
  const paymentHistory = [
    {
      date: '2025-01-10',
      amount: '5500',
      method: 'Credit Card',
      status: 'Completed',
    },
    {
      date: '2024-12-15',
      amount: '5000',
      method: 'Bank Transfer',
      status: 'Completed',
    },
    {
      date: '2024-11-20',
      amount: '6000',
      method: 'Mobile Banking',
      status: 'Pending',
    },
    {
      date: '2024-10-05',
      amount: '5500',
      method: 'Credit Card',
      status: 'Completed',
    },
  ];

  // Placeholder data for due payments
  const duePayments = [
    {
      month: 'January 2025',
      amount: '5500',
      dueDate: '2025-01-31',
    },
    {
      month: 'February 2025',
      amount: '5500',
      dueDate: '2025-02-28',
    },
  ];

  return (
    <Container className="mt-5 mb-5">
      <Row>
        <Col>
          <h2 className="mb-4 text-center text-light">Payment Dashboard</h2>
        </Col>
      </Row>

      {/* Payment History Section */}
      <Row className="mb-4">
        <Col>
          <Card className="shadow-lg border-light">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0 text-primary"><FaMoneyBillWave className="me-2" /> Payment History</h5>
              {/* Search Bar */}
              <Form className="d-flex">
                <InputGroup>
                  <InputGroup.Text>
                    <FaSearch />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search payments..."
                    disabled
                  />
                </InputGroup>
              </Form>
            </Card.Header>
            <Card.Body>
              {paymentHistory.length > 0 ? (
                <Table responsive bordered hover variant="light">
                  <thead className="table-primary">
                    <tr>
                      <th>#</th>
                      <th>Payment Date</th>
                      <th>Amount (Taka)</th>
                      <th>Payment Method</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentHistory.map((payment, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{payment.date}</td>
                        <td>{payment.amount}</td>
                        <td>{payment.method}</td>
                        <td>
                          {payment.status === 'Completed' ? (
                            <span className="text-success">
                              <FaCheckCircle className="me-1" /> {payment.status}
                            </span>
                          ) : (
                            <span className="text-danger">
                              <FaTimesCircle className="me-1" /> {payment.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <Alert variant="info">No payment history available.</Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Due Payments Section */}
      <Row>
        <Col>
          <Card className="shadow-lg border-light">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0 text-warning"><FaCreditCard className="me-2" /> Due Payments</h5>
              {/* Action Button */}
              <Button variant="primary" disabled>
                Pay Now
              </Button>
            </Card.Header>
            <Card.Body>
              {duePayments.length > 0 ? (
                duePayments.map((due, index) => (
                  <Card key={index} className="mb-3 shadow-sm">
                    <Card.Body>
                      <Row className="align-items-center">
                        <Col md={4}>
                          <h6 className="mb-0 text-info">{due.month}</h6>
                        </Col>
                        <Col md={3}>
                          <p className="mb-0">Amount: {due.amount} Taka</p>
                        </Col>
                        <Col md={3}>
                          <p className="mb-0">Due Date: {due.dueDate}</p>
                        </Col>
                        <Col md={2}>
                          <Button variant="success" disabled>
                            Pay Now
                          </Button>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <Alert variant="info">No due payments at the moment.</Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Payment;
