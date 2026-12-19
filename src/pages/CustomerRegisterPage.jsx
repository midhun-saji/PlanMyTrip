import { useState } from 'react';
import { Alert, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import BrandLogo from '../components/BrandLogo';

export default function CustomerRegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-vh-100 bg-te-pearl">
      <Row className="g-0 min-vh-100">
        <Col lg={6} className="d-none d-lg-block">
          <div
            className="te-auth-visual position-relative min-vh-100 d-flex flex-column justify-content-between p-5 text-white"
            style={{ backgroundImage: 'url(/images/munnar.jpg)' }}
          >
            <div className="position-relative z-2">
              <BrandLogo />
            </div>

            <div className="position-relative z-2" style={{ maxWidth: '470px' }}>
              <span className="te-eyebrow text-te-aqua">Traveller Account</span>
              <h2 className="display-5 text-white fw-semibold mb-3">
                Begin Your Kerala Story
              </h2>
              <p className="text-light text-opacity-85 mb-0">
                Create a traveller profile to manage upcoming Kerala escapes, explore verified
                agency offerings, and share reflections from your trips.
              </p>
            </div>
          </div>
        </Col>

        <Col lg={6} className="d-flex align-items-center justify-content-center p-4 p-md-5">
          <Card className="w-100 rounded-4 p-4 p-md-5 shadow border" style={{ maxWidth: '520px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <Link
                to="/"
                className="small fw-medium text-te-teal d-inline-flex align-items-center gap-2"
              >
                <FaArrowLeft size={11} /> Back to Home
              </Link>
              <Link to="/register/agency" className="small fw-medium">
                Register as Agency →
              </Link>
            </div>

            <h1 className="h2 mb-1">Customer Registration</h1>
            <p className="small text-muted mb-4">
              Join TravelEase to plan and track your personalized Kerala journeys.
            </p>

            {submitted && (
              <Alert variant="success" className="small rounded-3">
                UI Preview: Customer account form validated!{' '}
                <Link to="/dashboard/customer" className="fw-semibold">
                  Open Customer Dashboard →
                </Link>
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Full Name</Form.Label>
                    <Form.Control placeholder="e.g. Aarav Menon" required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Phone Number</Form.Label>
                    <Form.Control placeholder="+91 98470 00000" required />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Email Address</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" required />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">City & State</Form.Label>
                    <Form.Control placeholder="e.g. Bengaluru, Karnataka" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        className="border-end-0"
                        placeholder="Create password"
                        required
                      />
                      <InputGroup.Text
                        role="button"
                        onClick={() => setShowPassword((p) => !p)}
                        className="bg-white text-muted"
                        style={{ cursor: 'pointer' }}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </InputGroup.Text>
                    </InputGroup>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Confirm Password</Form.Label>
                    <Form.Control
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Repeat password"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col xs={12}>
                  <Form.Check
                    type="checkbox"
                    id="cust-terms"
                    className="small text-muted"
                    label="I agree to TravelEase Kerala’s Terms of Service & Privacy Policy."
                    required
                  />
                </Col>
                <Col xs={12} className="pt-1">
                  <button type="submit" className="btn btn-primary rounded-pill w-100 py-3">
                    Create Customer Account
                  </button>
                </Col>
              </Row>
            </Form>

            <p className="small text-center text-muted mt-4 mb-0">
              Already have an account?{' '}
              <Link to="/login" className="fw-semibold text-te-teal">
                Sign In
              </Link>
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

