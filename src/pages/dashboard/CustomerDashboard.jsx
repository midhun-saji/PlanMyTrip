import { useState } from 'react';
import { Alert, Badge, Card, Col, Form, Row, Table } from 'react-bootstrap';
import { Link, Route, Routes } from 'react-router-dom';
import {
  FaCalendarCheck,
  FaCommentDots,
  FaCompass,
  FaEnvelope,
  FaHome,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaStar,
  FaSuitcaseRolling,
  FaUserCircle,
} from 'react-icons/fa';
import DashboardLayout from '../../components/DashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import {
  customerBookings,
  customerFeedbackList,
  customerProfile,
} from '../../data/dashboardData';

function CustomerOverview() {
  const upcomingTrips = customerBookings.filter(
    (b) => b.status === 'Confirmed' || b.status === 'Upcoming'
  );

  return (
    <div className="d-flex flex-column gap-4">
      <Row className="g-4">
        <Col xl={8}>
          <div
            className="rounded-4 p-4 p-md-5 text-white h-100 d-flex flex-column justify-content-between"
            style={{ background: 'linear-gradient(125deg, #073B5C 0%, #087F95 100%)' }}
          >
            <div>
              <span className="te-eyebrow text-te-aqua">Traveller Sanctuary</span>
              <h2 className="display-6 text-white mb-2">
                Welcome back, {customerProfile.name}
              </h2>
              <p className="text-light text-opacity-85 mb-4" style={{ maxWidth: '520px' }}>
                Your upcoming Alleppey backwater voyage departs in 12 days. Review your
                itineraries, booking statuses, and past travel reflections below.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/packages" className="btn btn-te-gold rounded-pill btn-sm px-4 py-2">
                Explore New Packages
              </Link>
              <Link
                to="/dashboard/customer/bookings"
                className="btn btn-outline-light rounded-pill btn-sm px-4 py-2"
              >
                Manage My Bookings
              </Link>
            </div>
          </div>
        </Col>

        <Col xl={4}>
          <Card className="border rounded-4 shadow-sm p-4 h-100">
            <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0 bg-te-navy border border-2"
                style={{ width: '58px', height: '58px', borderColor: '#D9AD69', fontSize: '1.15rem' }}
              >
                {customerProfile.initials}
              </div>
              <div>
                <h3 className="h5 mb-1">{customerProfile.name}</h3>
                <Badge pill bg="warning-subtle" className="text-warning-emphasis px-3 py-1">
                  {customerProfile.tier}
                </Badge>
              </div>
            </div>

            <div className="d-flex flex-column gap-2 small text-muted">
              <div className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-te-teal" />
                <span>{customerProfile.email}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-te-teal" />
                <span>{customerProfile.phone}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-te-teal" />
                <span>{customerProfile.city}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaUserCircle className="text-te-teal" />
                <span>Member since {customerProfile.memberSince}</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        {customerProfile.stats.map((stat, idx) => (
          <Col key={stat.label} sm={6} xl={3}>
            <Card className="border rounded-4 shadow-sm p-4 h-100 te-hover-lift">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <span className="small text-muted fw-medium">{stat.label}</span>
                <span
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-te-teal fs-5"
                  style={{ width: '44px', height: '44px', backgroundColor: 'rgba(8,127,149,0.1)' }}
                >
                  {idx === 0 && <FaSuitcaseRolling />}
                  {idx === 1 && <FaCalendarCheck />}
                  {idx === 2 && <FaCompass />}
                  {idx === 3 && <FaStar />}
                </span>
              </div>
              <div className="font-serif fs-2 fw-bold" style={{ color: '#073B5C' }}>
                {stat.value}
              </div>
              <span className="small text-muted">{stat.note}</span>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="border rounded-4 shadow-sm p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h3 className="h4 mb-0">Upcoming Trips</h3>
            <span className="small text-muted">Scheduled departures across Kerala</span>
          </div>
          <Link to="/dashboard/customer/bookings" className="small fw-semibold text-te-teal">
            View All Bookings →
          </Link>
        </div>

        <Row className="g-3">
          {upcomingTrips.map((trip) => (
            <Col key={trip.id} lg={6}>
              <div className="border rounded-4 p-3 d-flex flex-column flex-sm-row gap-3 align-items-sm-center">
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="rounded-3 flex-shrink-0 object-fit-cover"
                  style={{ width: '115px', height: '92px' }}
                />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                    <span className="small fw-semibold text-te-teal">
                      {trip.id} · {trip.destination}
                    </span>
                    <StatusBadge status={trip.status} />
                  </div>
                  <h4 className="h6 mb-1">{trip.packageTitle}</h4>
                  <p className="small text-muted mb-2">
                    {trip.agencyName} · {trip.travelDates} ({trip.guests})
                  </p>
                  <div className="d-flex justify-content-between align-items-center">
                    <strong className="small" style={{ color: '#073B5C' }}>
                      ₹{trip.amount.toLocaleString('en-IN')}
                    </strong>
                    <Link to="/packages/pkg-alleppey-royale-cruise" className="small fw-semibold text-te-teal">
                      Itinerary →
                    </Link>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      <Card className="border rounded-4 shadow-sm p-4">
        <h3 className="h4 mb-3">Recent Bookings</h3>
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Booking ID</th>
              <th>Package & Agency</th>
              <th>Dates</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody className="small">
            {customerBookings.slice(0, 4).map((b) => (
              <tr key={b.id}>
                <td className="fw-semibold">{b.id}</td>
                <td>
                  <strong className="d-block">{b.packageTitle}</strong>
                  <small className="text-muted">{b.agencyName}</small>
                </td>
                <td>{b.travelDates}</td>
                <td className="fw-semibold">₹{b.amount.toLocaleString('en-IN')}</td>
                <td><StatusBadge status={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

function MyBookingsPage() {
  const [filter, setFilter] = useState('All');
  const statuses = ['All', 'Confirmed', 'Upcoming', 'Completed', 'Cancelled'];
  const list =
    filter === 'All'
      ? customerBookings
      : customerBookings.filter((b) => b.status === filter);

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="h3 mb-1">My Bookings</h2>
          <p className="small text-muted mb-0">
            Track upcoming, completed, and past Kerala tour reservations.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`btn btn-sm rounded-pill px-3 ${
                filter === s ? 'btn-primary' : 'btn-outline-primary'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>Booking Ref</th>
            <th>Tour Package</th>
            <th>Destination</th>
            <th>Travel Dates</th>
            <th>Guests</th>
            <th>Tariff</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="small">
          {list.map((b) => (
            <tr key={b.id}>
              <td className="fw-semibold">{b.id}</td>
              <td>
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={b.image}
                    alt={b.destination}
                    className="rounded-2 object-fit-cover"
                    style={{ width: '44px', height: '36px' }}
                  />
                  <div>
                    <strong className="d-block">{b.packageTitle}</strong>
                    <small className="text-muted">{b.agencyName}</small>
                  </div>
                </div>
              </td>
              <td>{b.destination}</td>
              <td>{b.travelDates}</td>
              <td>{b.guests}</td>
              <td className="fw-semibold">₹{b.amount.toLocaleString('en-IN')}</td>
              <td><StatusBadge status={b.status} /></td>
              <td>
                <Link
                  to="/dashboard/customer/feedback"
                  className="btn btn-outline-primary rounded-pill btn-sm px-3"
                >
                  {b.status === 'Completed' ? 'Review' : 'Details'}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

function CustomerFeedbackPage() {
  const [rating, setRating] = useState(5);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedNotice(true);
  };

  return (
    <Row className="g-4">
      <Col lg={5}>
        <Card className="border rounded-4 shadow-sm p-4">
          <h2 className="h4 mb-1">Share Trip Feedback</h2>
          <p className="small text-muted mb-4">
            Rate your experience with Kerala partner agencies.
          </p>

          {savedNotice && (
            <Alert variant="success" className="small rounded-3">
              UI Preview: Feedback submitted visually!
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold">Select Completed Trip</Form.Label>
              <Form.Select>
                {customerBookings
                  .filter((b) => b.status === 'Completed')
                  .map((b) => (
                    <option key={b.id}>
                      {b.packageTitle} ({b.agencyName})
                    </option>
                  ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold d-block">Overall Rating</Form.Label>
              <div className="d-flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="btn btn-light border px-3 py-2"
                    aria-label={`Rate ${star} stars`}
                  >
                    <FaStar style={{ color: star <= rating ? '#D9AD69' : '#CBD5E1' }} />
                  </button>
                ))}
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="small fw-semibold">Your Review</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Share highlights about your stay, chauffeur, houseboat crew, or itinerary..."
                required
              />
            </Form.Group>

            <button type="submit" className="btn btn-primary rounded-pill w-100 py-2">
              Submit Feedback
            </button>
          </Form>
        </Card>
      </Col>

      <Col lg={7}>
        <Card className="border rounded-4 shadow-sm p-4">
          <h2 className="h4 mb-3">Your Published Reviews</h2>
          <div className="d-flex flex-column gap-3">
            {customerFeedbackList.map((fb) => (
              <div key={fb.id} className="p-3 rounded-3 border bg-te-pearl">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <strong className="d-block">{fb.packageTitle}</strong>
                    <small className="text-muted">
                      {fb.agencyName} · {fb.date}
                    </small>
                  </div>
                  <div className="d-flex gap-1">
                    {Array.from({ length: fb.rating }).map((_, i) => (
                      <FaStar key={i} size={12} className="text-te-gold" />
                    ))}
                  </div>
                </div>
                <p className="small text-dark mb-2">“{fb.comment}”</p>
                <div className="p-2 px-3 rounded-2 bg-white border small text-muted">
                  <strong className="text-dark">Agency Reply:</strong> {fb.agencyReply}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Col>
    </Row>
  );
}

export default function CustomerDashboard() {
  const navItems = [
    { to: '/dashboard/customer', label: 'Overview', icon: <FaHome />, end: true },
    { to: '/dashboard/customer/bookings', label: 'My Bookings', icon: <FaSuitcaseRolling /> },
    { to: '/dashboard/customer/feedback', label: 'Feedback', icon: <FaCommentDots /> },
  ];

  return (
    <DashboardLayout
      portalTitle="Customer Dashboard"
      roleLabel="Traveller Portal"
      userName={customerProfile.name}
      userSubtitle={customerProfile.tier}
      navItems={navItems}
    >
      <Routes>
        <Route index element={<CustomerOverview />} />
        <Route path="bookings" element={<MyBookingsPage />} />
        <Route path="feedback" element={<CustomerFeedbackPage />} />
      </Routes>
    </DashboardLayout>
  );
}
