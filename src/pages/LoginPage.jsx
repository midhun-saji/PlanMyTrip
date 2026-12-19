import { useState } from 'react';
import { Alert, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import BrandLogo from '../components/BrandLogo';

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const lower = email.toLowerCase();
    if (lower.includes('admin')) {
      navigate('/dashboard/admin');
    } else if (lower.includes('agency')) {
      navigate('/dashboard/agency');
    } else {
      navigate('/dashboard/customer');
    }
  };

  return (
    <div className="min-vh-100 bg-te-pearl">
      <Row className="g-0 min-vh-100">
        <Col lg={6} className="d-none d-lg-block">
          <div
            className="te-auth-visual position-relative min-vh-100 d-flex flex-column justify-content-between p-5 text-white"
            style={{ backgroundImage: 'url(/images/alleppey.jpg)' }}
          >
            <div className="position-relative z-2">
              <BrandLogo />
            </div>

            <div className="position-relative z-2" style={{ maxWidth: '460px' }}>
              <span className="te-eyebrow text-te-aqua">Unified Sign In</span>
              <h2 className="display-5 text-white fw-semibold mb-3">
                Return to God’s Own Country
              </h2>
              <p className="text-light text-opacity-85 mb-0">
                Access your curated itineraries, agency workspace, or platform administration
                from one seamless TravelEase gateway.
              </p>
            </div>
          </div>
        </Col>

        <Col lg={6} className="d-flex align-items-center justify-content-center p-4 p-md-5">
          <Card className="w-100 rounded-4 p-4 p-md-5 shadow border" style={{ maxWidth: '470px' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <Link
                to="/"
                className="small fw-medium text-te-teal d-inline-flex align-items-center gap-2"
              >
                <FaArrowLeft size={11} /> Back to Home
              </Link>
              <span className="small text-muted">TravelEase Portal</span>
            </div>

            <h1 className="h2 mb-2">Welcome Back</h1>
            <p className="small text-muted mb-4">
              Sign in with your email and password to continue.
            </p>

            {forgotNotice && (
              <Alert
                variant="info"
                dismissible
                onClose={() => setForgotNotice(false)}
                className="small rounded-3 py-2"
              >
                UI Preview: Password reset instructions link placeholder triggered.
              </Alert>
            )}

            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-semibold">Email Address</Form.Label>
                <Form.Control
                  type="email"
                  className="py-2"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label className="small fw-semibold">Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    className="py-2 border-end-0"
                    placeholder="Enter your password"
                    required
                  />
                  <InputGroup.Text
                    role="button"
                    tabIndex={0}
                    onClick={() => setShowPassword((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setShowPassword((prev) => !prev);
                    }}
                    className="bg-white text-muted"
                    style={{ cursor: 'pointer' }}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              <div className="d-flex justify-content-end mb-4">
                <button
                  type="button"
                  onClick={() => setForgotNotice(true)}
                  className="btn btn-link btn-sm p-0 text-decoration-none text-te-teal"
                >
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="btn btn-primary rounded-pill w-100 py-3 mb-4">
                Login
              </button>
            </Form>

            <div className="text-center border-top pt-4">
              <p className="small text-muted mb-3">New to TravelEase Kerala?</p>
              <div className="d-grid gap-2">
                <Link to="/register/customer" className="btn btn-outline-primary rounded-pill btn-sm py-2">
                  Customer Registration
                </Link>
                <Link to="/register/agency" className="btn btn-te-gold rounded-pill btn-sm py-2">
                  Travel Agency Registration
                </Link>
              </div>
            </div>

            <div className="mt-4 pt-3 border-top text-center">
              <span className="d-block text-uppercase text-muted mb-2" style={{ fontSize: '0.68rem', letterSpacing: '0.12em' }}>
                Direct UI Dashboard Previews
              </span>
              <div className="d-flex justify-content-center gap-3 small">
                <Link to="/dashboard/customer" className="text-te-teal">Customer</Link>
                <span className="text-muted">·</span>
                <Link to="/dashboard/agency" className="text-te-teal">Agency</Link>
                <span className="text-muted">·</span>
                <Link to="/dashboard/admin" className="text-te-teal">Admin</Link>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
