import { useEffect, useState } from 'react';
import { Alert, Card, Col, Form, InputGroup, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import { clearAuthError, registerCustomer } from '../store/slices/authSlice';
import { fetchCustomers } from '../store/slices/usersSlice';
import BrandLogo from '../components/BrandLogo';

export default function CustomerRegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    const res = await dispatch(registerCustomer({ name, phone, email, city, password }));
    if (registerCustomer.fulfilled.match(res)) {
      dispatch(fetchCustomers());
      navigate('/login', {
        state: {
          email: email.trim(),
          notice: 'Registration successful! Please log in with your email and password.',
        },
      });
    }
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
              <Link to="/login" className="small fw-medium">
                Sign In →
              </Link>
            </div>

            <h1 className="h2 mb-1">Customer Registration</h1>
            <p className="small text-muted mb-4">
              Join TravelEase to plan and track your personalized Kerala journeys.
            </p>

            {(localError || error) && (
              <Alert variant="danger" className="small rounded-3">
                {localError || error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Full Name</Form.Label>
                    <Form.Control
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Menon"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Phone Number</Form.Label>
                    <Form.Control
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98470 00000"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">City & State</Form.Label>
                    <Form.Control
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Bengaluru, Karnataka"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        className="border-end-0"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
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
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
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
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary rounded-pill w-100 py-3"
                  >
                    {loading ? 'Creating Account...' : 'Create Customer Account'}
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
