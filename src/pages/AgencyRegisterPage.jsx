import { useState } from 'react';
import { Alert, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaClock, FaEye, FaEyeSlash } from 'react-icons/fa';
import BrandLogo from '../components/BrandLogo';

export default function AgencyRegisterPage() {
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
            style={{ backgroundImage: 'url(/images/kochi.jpg)' }}
          >
            <div className="position-relative z-2">
              <BrandLogo subtitle="Partner Network" />
            </div>

            <div className="position-relative z-2" style={{ maxWidth: '470px' }}>
              <span className="te-eyebrow text-te-aqua">Agency Onboarding</span>
              <h2 className="display-5 text-white fw-semibold mb-3">
                Showcase Your Kerala Craftsmanship
              </h2>
              <p className="text-light text-opacity-85 mb-0">
                Join Kerala’s premier curated tourism marketplace. Publish bespoke packages,
                manage bookings, and connect with discerning travelers worldwide.
              </p>
            </div>
          </div>
        </Col>

        <Col lg={6} className="d-flex align-items-center justify-content-center p-4 p-md-5">
          <Card className="w-100 rounded-4 p-4 p-md-5 shadow border" style={{ maxWidth: '550px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <Link
                to="/"
                className="small fw-medium text-te-teal d-inline-flex align-items-center gap-2"
              >
                <FaArrowLeft size={11} /> Back to Home
              </Link>
              <Link to="/register/customer" className="small fw-medium">
                Register as Traveller →
              </Link>
            </div>

            <h1 className="h2 mb-1">Travel Agency Registration</h1>
            <p className="small text-muted mb-3">
              Apply to list your curated Kerala tour packages on TravelEase.
            </p>

            <Alert
              variant="warning"
              className="border-start border-4 border-warning rounded-3 mb-4 d-flex align-items-start gap-2 small"
            >
              <FaClock className="mt-1 flex-shrink-0" />
              <span>
                <strong>Verification Notice:</strong> Newly registered agencies enter a{' '}
                <em>Pending Approval</em> review state by TravelEase Admin before publishing live packages.
              </span>
            </Alert>

            {submitted && (
              <Alert variant="warning" className="small rounded-3">
                UI Preview: Agency application submitted in <strong>Pending Approval</strong> state!{' '}
                <Link to="/dashboard/agency" className="fw-semibold">
                  Preview Agency Dashboard →
                </Link>
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Agency Name</Form.Label>
                    <Form.Control placeholder="e.g. Malabar Heritage Voyages" required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Primary Contact Person</Form.Label>
                    <Form.Control placeholder="e.g. Mathew Thomas" required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Business Email</Form.Label>
                    <Form.Control type="email" placeholder="concierge@agency.in" required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Contact Phone</Form.Label>
                    <Form.Control placeholder="+91 484 221 0000" required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Kerala Base City</Form.Label>
                    <Form.Select>
                      <option>Fort Kochi / Ernakulam</option>
                      <option>Alleppey</option>
                      <option>Munnar / Idukki</option>
                      <option>Wayanad</option>
                      <option>Thekkady</option>
                      <option>Thiruvananthapuram / Kovalam</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Kerala Tourism Reg. No.</Form.Label>
                    <Form.Control placeholder="KRL-TOUR-2026-XXX" required />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Agency Specialty & Short Bio</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      placeholder="Describe your signature Kerala circuits, houseboat fleet, or highland stays..."
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Account Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        className="border-end-0"
                        placeholder="Create strong password"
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
                <Col xs={12} className="pt-1">
                  <button type="submit" className="btn btn-te-gold rounded-pill w-100 py-3">
                    Submit Agency Application
                  </button>
                </Col>
              </Row>
            </Form>

            <p className="small text-center text-muted mt-4 mb-0">
              Already registered?{' '}
              <Link to="/login" className="fw-semibold text-te-teal">
                Login to Agency Portal
              </Link>
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
