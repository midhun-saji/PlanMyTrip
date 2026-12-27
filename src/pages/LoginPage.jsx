import { useEffect, useState } from 'react';
import { Alert, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import { clearAuthError, loginUser } from '../store/slices/authSlice';
import BrandLogo from '../components/BrandLogo';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [forgotNotice, setForgotNotice] = useState(false);
  const registrationNotice = location.state?.notice || '';

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(res)) {
      navigate(`/dashboard/${res.payload.role}`);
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

            {registrationNotice && (
              <Alert variant="success" className="small rounded-3 py-2">
                {registrationNotice}
              </Alert>
            )}

            {error && (
              <Alert variant="danger" className="small rounded-3 py-2">
                {error}
              </Alert>
            )}

            {forgotNotice && (
              <Alert
                variant="info"
                dismissible
                onClose={() => setForgotNotice(false)}
                className="small rounded-3 py-2"
              >
                Contact TravelEase support or use demo password <code>password123</code> for seeded accounts.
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary rounded-pill w-100 py-3 mb-4"
              >
                {loading ? 'Signing In...' : 'Login'}
              </button>
            </Form>

            <div className="text-center border-top pt-4">
              <p className="small text-muted mb-3">
                New customer to TravelEase Kerala? (Agencies & Admins sign in above)
              </p>
              <div className="d-grid gap-2">
                <Link to="/register/customer" className="btn btn-outline-primary rounded-pill btn-sm py-2">
                  Customer Registration
                </Link>
              </div>
            </div>

            <div className="mt-4 pt-3 border-top text-center">
              <span className="d-block text-uppercase text-muted mb-2" style={{ fontSize: '0.68rem', letterSpacing: '0.12em' }}>
                Quick Fill Demo Accounts (Password: password123)
              </span>
              <div className="d-flex justify-content-center gap-3 small">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('concierge@malabarheritage.in');
                    setPassword('password123');
                  }}
                  className="btn btn-link btn-sm p-0 text-te-teal"
                >
                  Agency
                </button>
                <span className="text-muted">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@travelease.com');
                    setPassword('password123');
                  }}
                  className="btn btn-link btn-sm p-0 text-te-teal"
                >
                  Admin
                </button>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
