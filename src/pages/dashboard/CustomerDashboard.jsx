import { useEffect, useState } from 'react';
import { Alert, Card, Col, Form, Row, Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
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
import { customerProfile } from '../../data/dashboardData';
import { updateBookingStatus } from '../../store/slices/bookingSlice';
import { submitFeedback } from '../../store/slices/feedbackSlice';

function useCustomerContext() {
  const user = useSelector((state) => state.auth.user);
  const allBookings = useSelector((state) => state.bookings.items);
  const allFeedback = useSelector((state) => state.feedback.items);
  const packages = useSelector((state) => state.catalog.packages);

  const profile =
    user && user.role === 'customer'
      ? {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone || '+91 98470 54321',
          city: user.city || 'Bengaluru, Karnataka',
          memberSince: user.memberSince || 'March 2025',
          initials:
            user.initials ||
            user.name
              .split(/\s+/)
              .map((w) => w[0])
              .slice(0, 2)
              .join('')
              .toUpperCase(),
        }
      : { id: 'USR-CUST-1', ...customerProfile };

  const myBookings = allBookings.filter(
    (b) =>
      b.customerId === profile.id ||
      b.customerEmail === profile.email ||
      (!user && !b.customerId)
  );

  const myFeedback = allFeedback.filter(
    (f) => f.customerId === profile.id || f.customerName === profile.name
  );

  return { profile, myBookings, myFeedback, packages };
}

function CustomerOverview() {
  const { profile, myBookings, myFeedback } = useCustomerContext();
  const upcomingTrips = myBookings.filter(
    (b) => b.status === 'Pending' || b.status === 'Confirmed' || b.status === 'Upcoming'
  );
  const uniqueDestinations = new Set(myBookings.map((b) => b.destination)).size;

  const stats = [
    {
      label: 'Total Bookings',
      value: String(myBookings.length).padStart(2, '0'),
      note: `${myBookings.filter((b) => b.status === 'Completed').length} Completed · ${upcomingTrips.length} Upcoming`,
    },
    {
      label: 'Upcoming Trips',
      value: String(upcomingTrips.length).padStart(2, '0'),
      note: upcomingTrips[0] ? `Next: ${upcomingTrips[0].destination}` : 'Plan your next escape',
    },
    {
      label: 'Destinations Visited',
      value: String(uniqueDestinations).padStart(2, '0'),
      note: 'Across Kerala regions',
    },
    {
      label: 'Reviews Shared',
      value: String(myFeedback.length).padStart(2, '0'),
      note: 'Verified feedback',
    },
  ];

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
                Welcome back, {profile.name}
              </h2>
              <p className="text-light text-opacity-85 mb-4" style={{ maxWidth: '520px' }}>
                Review your live Kerala itineraries, manage booking statuses, and share travel reflections directly with our partner agencies.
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
                {profile.initials}
              </div>
              <div>
                <h3 className="h5 mb-0">{profile.name}</h3>
              </div>
            </div>

            <div className="d-flex flex-column gap-2 small text-muted">
              <div className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-te-teal" />
                <span>{profile.email}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-te-teal" />
                <span>{profile.phone}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-te-teal" />
                <span>{profile.city}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaUserCircle className="text-te-teal" />
                <span>Member since {profile.memberSince}</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        {stats.map((stat, idx) => (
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

        {upcomingTrips.length === 0 ? (
          <p className="small text-muted mb-0">
            No upcoming bookings right now. <Link to="/packages">Explore Kerala packages →</Link>
          </p>
        ) : (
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
                        ₹{Number(trip.amount).toLocaleString('en-IN')}
                      </strong>
                      <Link
                        to={`/packages/${trip.packageId || 'pkg-alleppey-royale-cruise'}`}
                        className="small fw-semibold text-te-teal"
                      >
                        Itinerary →
                      </Link>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        )}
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
            {myBookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">
                  No bookings yet.
                </td>
              </tr>
            ) : (
              myBookings.slice(0, 5).map((b) => (
                <tr key={b.id}>
                  <td className="fw-semibold">{b.id}</td>
                  <td>
                    <strong className="d-block">{b.packageTitle}</strong>
                    <small className="text-muted">{b.agencyName}</small>
                  </td>
                  <td>{b.travelDates}</td>
                  <td className="fw-semibold">₹{Number(b.amount).toLocaleString('en-IN')}</td>
                  <td><StatusBadge status={b.status} /></td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

function MyBookingsPage() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { myBookings } = useCustomerContext();
  const [filter, setFilter] = useState('All');
  const [notice, setNotice] = useState(location.state?.notice || '');

  useEffect(() => {
    if (location.state?.notice) {
      setNotice(location.state.notice);
    }
  }, [location.state]);

  const statuses = ['All', 'Pending', 'Confirmed', 'Upcoming', 'Completed', 'Cancelled'];
  const list =
    filter === 'All' ? myBookings : myBookings.filter((b) => b.status === filter);

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      {notice && (
        <Alert
          variant="success"
          dismissible
          onClose={() => setNotice('')}
          className="rounded-3 small mb-4"
        >
          {notice}
        </Alert>
      )}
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
          {list.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center text-muted py-4">
                No bookings found. <Link to="/packages">Explore Kerala tour packages →</Link>
              </td>
            </tr>
          ) : (
            list.map((b) => (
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
              <td className="fw-semibold">₹{Number(b.amount).toLocaleString('en-IN')}</td>
              <td><StatusBadge status={b.status} /></td>
              <td>
                <div className="d-flex gap-2">
                  {b.status === 'Completed' ? (
                    <Link
                      to="/dashboard/customer/feedback"
                      className="btn btn-outline-primary rounded-pill btn-sm px-3"
                    >
                      Review
                    </Link>
                  ) : b.status !== 'Cancelled' ? (
                    <button
                      type="button"
                      onClick={() => dispatch(updateBookingStatus({ id: b.id, status: 'Cancelled' }))}
                      className="btn btn-outline-danger rounded-pill btn-sm px-3"
                    >
                      Cancel
                    </button>
                  ) : (
                    <Link
                      to={`/packages/${b.packageId || 'pkg-munnar-mist-royal'}`}
                      className="btn btn-outline-secondary rounded-pill btn-sm px-3"
                    >
                      View
                    </Link>
                  )}
                </div>
              </td>
            </tr>
            ))
          )}
        </tbody>
      </Table>
    </Card>
  );
}

function CustomerFeedbackPage() {
  const dispatch = useDispatch();
  const { profile, myBookings, myFeedback, packages } = useCustomerContext();
  const selectablePackages =
    myBookings.length > 0
      ? myBookings
      : packages.map((p) => ({
          id: p.id,
          packageId: p.id,
          packageTitle: p.title,
          agencyId: p.agencyId,
          agencyName: p.agencyName,
        }));

  const [selectedPkgTitle, setSelectedPkgTitle] = useState(
    selectablePackages[0]?.packageTitle || ''
  );
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const matched =
      selectablePackages.find((b) => b.packageTitle === selectedPkgTitle) ||
      selectablePackages[0];
    const pkgObj = packages.find((p) => p.title === selectedPkgTitle);

    const res = await dispatch(
      submitFeedback({
        customerId: profile.id,
        customerName: profile.name,
        packageId: matched?.packageId || pkgObj?.id || 'pkg-munnar-mist-royal',
        packageTitle: matched?.packageTitle || selectedPkgTitle,
        agencyId: matched?.agencyId || pkgObj?.agencyId || 'malabar-heritage',
        agencyName: matched?.agencyName || pkgObj?.agencyName || 'Malabar Heritage Voyages',
        rating,
        comment,
      })
    );

    if (submitFeedback.fulfilled.match(res)) {
      setSavedNotice(true);
      setComment('');
    }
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
              Thank you! Your feedback has been published.
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-semibold">Select Package</Form.Label>
              <Form.Select
                value={selectedPkgTitle}
                onChange={(e) => setSelectedPkgTitle(e.target.value)}
              >
                {selectablePackages.map((b) => (
                  <option key={b.id} value={b.packageTitle}>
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
                value={comment}
                onChange={(e) => setComment(e.target.value)}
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
            {myFeedback.map((fb) => (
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
                {fb.agencyReply && (
                  <div className="p-2 px-3 rounded-2 bg-white border small text-muted">
                    <strong className="text-dark">Agency Reply:</strong> {fb.agencyReply}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </Col>
    </Row>
  );
}

export default function CustomerDashboard() {
  const { profile } = useCustomerContext();

  const navItems = [
    { to: '/dashboard/customer', label: 'Overview', icon: <FaHome />, end: true },
    { to: '/dashboard/customer/bookings', label: 'My Bookings', icon: <FaSuitcaseRolling /> },
    { to: '/dashboard/customer/feedback', label: 'Feedback', icon: <FaCommentDots /> },
  ];

  return (
    <DashboardLayout
      portalTitle="Customer Dashboard"
      roleLabel="Traveller Portal"
      userName={profile.name}
      userSubtitle={profile.city}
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
