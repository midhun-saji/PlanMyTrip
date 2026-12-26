import { useState } from 'react';
import { Alert, Card, Col, Form, Row, Table } from 'react-bootstrap';
import { Link, Route, Routes, useParams } from 'react-router-dom';
import {
  FaBoxOpen,
  FaCalendarCheck,
  FaCheckCircle,
  FaClock,
  FaCommentDots,
  FaEdit,
  FaHome,
  FaPlusCircle,
  FaRupeeSign,
  FaStar,
  FaSuitcase,
} from 'react-icons/fa';
import DashboardLayout from '../../components/DashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import { destinations, packages as allPackages } from '../../data/keralaData';
import {
  agencyBookingsData,
  agencyFeedbackData,
  agencyProfile,
} from '../../data/dashboardData';

function AgencyOverview() {
  const [previewPending, setPreviewPending] = useState(false);
  const agencyPackages = allPackages.filter(
    (p) => p.agencyId === 'malabar-heritage' || p.agencyId === 'western-ghats-trails'
  );

  return (
    <div className="d-flex flex-column gap-4">
      <Card className="border rounded-4 shadow-sm p-3 d-flex flex-row flex-wrap justify-content-between align-items-center gap-3">
        <div className="d-flex align-items-center gap-2 small">
          <span className="fw-semibold text-muted">Visual Account State Preview:</span>
          {previewPending ? (
            <StatusBadge status="Pending Admin Approval" />
          ) : (
            <StatusBadge status="Verified Partner Active" />
          )}
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            onClick={() => setPreviewPending(false)}
            className={`btn btn-sm rounded-pill px-3 ${
              !previewPending ? 'btn-primary' : 'btn-outline-primary'
            }`}
          >
            Approved Agency View
          </button>
          <button
            type="button"
            onClick={() => setPreviewPending(true)}
            className={`btn btn-sm rounded-pill px-3 ${
              previewPending ? 'btn-te-gold' : 'btn-outline-primary'
            }`}
          >
            Pending Approval State
          </button>
        </div>
      </Card>

      {previewPending && (
        <Alert variant="warning" className="border-start border-4 border-warning rounded-4 p-4 mb-0">
          <Row className="align-items-center gy-3">
            <Col lg={8}>
              <div className="d-flex align-items-center gap-2 mb-2">
                <FaClock />
                <span className="fw-bold text-uppercase small" style={{ letterSpacing: '0.08em' }}>
                  Newly Registered Agency · Pending Verification
                </span>
              </div>
              <h2 className="h4 mb-2">Your TravelEase Partner Application Is Under Review</h2>
              <p className="small text-muted mb-3">
                Thank you for registering with TravelEase Kerala. Our administrative verification team is reviewing your Kerala Tourism registration (<strong>{agencyProfile.licenseId}</strong>). Package publishing and live booking acceptance unlock automatically once approved.
              </p>
              <div className="d-flex flex-wrap gap-3 small">
                <span className="text-success fw-medium">✓ Profile Submitted</span>
                <span className="fw-medium">◷ Tourism License Check (In Progress)</span>
                <span className="text-muted">○ Live Storefront Activation</span>
              </div>
            </Col>
            <Col lg={4} className="text-lg-end">
              <div className="bg-white rounded-3 p-3 border d-inline-block text-start">
                <small className="text-muted d-block">Estimated Review Window</small>
                <strong className="d-block" style={{ color: '#073B5C' }}>24 – 48 Business Hours</strong>
                <small className="text-muted">Draft packages can be prepared in advance.</small>
              </div>
            </Col>
          </Row>
        </Alert>
      )}

      <div
        className="rounded-4 p-4 p-md-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-3"
        style={{ background: 'linear-gradient(125deg, #073B5C 0%, #073B62 60%, #087F95 100%)' }}
      >
        <div>
          <span className="te-eyebrow text-te-aqua">Partner Studio</span>
          <h2 className="display-6 text-white mb-1">{agencyProfile.name}</h2>
          <p className="text-light text-opacity-80 mb-0 small">
            {agencyProfile.location} · License {agencyProfile.licenseId}
          </p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <Link to="/dashboard/agency/packages/new" className="btn btn-te-gold rounded-pill px-4 py-2">
            <FaPlusCircle /> Add New Package
          </Link>
          <Link to="/dashboard/agency/bookings" className="btn btn-outline-light rounded-pill px-4 py-2">
            Manage Bookings
          </Link>
        </div>
      </div>

      <Row className="g-4">
        {agencyProfile.stats.map((stat, idx) => (
          <Col key={stat.label} sm={6} xl={3}>
            <Card className="border rounded-4 shadow-sm p-4 h-100 te-hover-lift">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <span className="small text-muted fw-medium">{stat.label}</span>
                <span
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-te-teal fs-5"
                  style={{ width: '44px', height: '44px', backgroundColor: 'rgba(8,127,149,0.1)' }}
                >
                  {idx === 0 && <FaBoxOpen />}
                  {idx === 1 && <FaCalendarCheck />}
                  {idx === 2 && <FaRupeeSign />}
                  {idx === 3 && <FaStar />}
                </span>
              </div>
              <div className="font-serif fs-2 fw-bold" style={{ color: '#073B5C' }}>
                {stat.value}
              </div>
              <span className="small text-muted">{stat.trend}</span>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="border rounded-4 shadow-sm p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h3 className="h4 mb-0">Package Management</h3>
            <span className="small text-muted">Curated Kerala offerings listed under your agency</span>
          </div>
          <Link to="/dashboard/agency/packages/new" className="btn btn-primary rounded-pill btn-sm px-4">
            + Create Package
          </Link>
        </div>

        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Package</th>
              <th>Destination</th>
              <th>Duration</th>
              <th>Tariff</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="small">
            {agencyPackages.map((pkg) => (
              <tr key={pkg.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="rounded-2 object-fit-cover"
                      style={{ width: '48px', height: '38px' }}
                    />
                    <div>
                      <strong className="d-block">{pkg.title}</strong>
                      <small className="text-muted">{pkg.travelType}</small>
                    </div>
                  </div>
                </td>
                <td>{pkg.destination}</td>
                <td>{pkg.duration}</td>
                <td className="fw-semibold">₹{pkg.price.toLocaleString('en-IN')}</td>
                <td>
                  <FaStar className="me-1 text-te-gold" size={12} />
                  {pkg.rating}
                </td>
                <td>
                  <StatusBadge status={previewPending ? 'Pending Approval' : 'Published'} />
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Link
                      to={`/dashboard/agency/packages/edit/${pkg.id}`}
                      className="btn btn-outline-primary rounded-pill btn-sm px-3 d-inline-flex align-items-center gap-1"
                    >
                      <FaEdit size={11} /> Edit
                    </Link>
                    <Link to={`/packages/${pkg.id}`} className="btn btn-light border rounded-pill btn-sm px-3">
                      Preview
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

function AgencyPackageForm({ mode = 'add' }) {
  const { id } = useParams();
  const existing = mode === 'edit' ? allPackages.find((p) => p.id === id) || allPackages[0] : null;
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="h3 mb-1">
            {mode === 'edit' ? 'Edit Tour Package' : 'Add New Kerala Tour Package'}
          </h2>
          <p className="small text-muted mb-0">
            {mode === 'edit'
              ? `Updating details for "${existing?.title}"`
              : 'Craft an editorial itinerary with transparent inclusions and pricing.'}
          </p>
        </div>
        <Link to="/dashboard/agency" className="btn btn-outline-primary rounded-pill btn-sm px-3">
          ← Back to Packages
        </Link>
      </div>

      {saved && (
        <Alert variant="success" className="small rounded-3">
          UI Preview: Package {mode === 'edit' ? 'changes' : 'listing'} validated visually (static UI mode).
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={8}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Package Title</Form.Label>
              <Form.Control
                defaultValue={existing?.title || ''}
                placeholder="e.g. Munnar Tea Estate & Kolukkumalai Sunrise Escape"
                required
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Kerala Destination</Form.Label>
              <Form.Select defaultValue={existing?.destination || 'Munnar'}>
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Duration</Form.Label>
              <Form.Control defaultValue={existing?.duration || '4 Days / 3 Nights'} required />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Price per Guest (₹)</Form.Label>
              <Form.Control type="number" defaultValue={existing?.price || 32000} required />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Travel Style</Form.Label>
              <Form.Select defaultValue={existing?.travelType || 'Luxury'}>
                <option>Luxury</option>
                <option>Honeymoon</option>
                <option>Family</option>
                <option>Adventure</option>
                <option>Wellness</option>
                <option>Cultural</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Stay / Resort Category</Form.Label>
              <Form.Control defaultValue={existing?.hotelCategory || '5-Star Heritage Resort'} />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Included Transport</Form.Label>
              <Form.Control defaultValue={existing?.transport || 'Private AC Innova Hycross'} />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Package Narrative & Summary</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                defaultValue={existing?.summary || ''}
                placeholder="Describe the sensory highlights, accommodations, and local experiences..."
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Included Services (One per line)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                defaultValue={existing ? existing.included.join('\n') : ''}
                placeholder="Luxury accommodation&#10;Daily gourmet breakfast&#10;Private chauffeur transfers"
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Excluded Services (One per line)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                defaultValue={existing ? existing.excluded.join('\n') : ''}
                placeholder="Airfare / Rail tickets&#10;Personal spa sessions"
              />
            </Form.Group>
          </Col>

          <Col xs={12} className="pt-2 d-flex gap-2">
            <button type="submit" className="btn btn-primary rounded-pill px-5 py-2">
              {mode === 'edit' ? 'Save Package Updates' : 'Publish Package Draft'}
            </button>
            <Link to="/dashboard/agency" className="btn btn-outline-primary rounded-pill px-4 py-2">
              Cancel
            </Link>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}

function AgencyBookingsPage() {
  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <div className="mb-4">
        <h2 className="h3 mb-1">Manage Customer Bookings</h2>
        <p className="small text-muted mb-0">
          Review traveler reservations, departure dates, and booking statuses.
        </p>
      </div>

      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>Booking ID</th>
            <th>Guest</th>
            <th>Tour Package</th>
            <th>Departure</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="small">
          {agencyBookingsData.map((b) => (
            <tr key={b.id}>
              <td className="fw-semibold">{b.id}</td>
              <td>
                <strong className="d-block">{b.customer}</strong>
                <small className="text-muted">{b.email}</small>
              </td>
              <td>{b.packageTitle}</td>
              <td>{b.travelDate}</td>
              <td>{b.guests} Adults</td>
              <td className="fw-semibold">₹{b.totalAmount.toLocaleString('en-IN')}</td>
              <td><StatusBadge status={b.status} /></td>
              <td>
                <button type="button" className="btn btn-outline-primary rounded-pill btn-sm px-3">
                  {b.status === 'Pending' ? 'Confirm' : 'View'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

function AgencyFeedbackPage() {
  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Customer Feedback</h2>
      <p className="small text-muted mb-4">
        Guest reviews and ratings left for your Kerala packages.
      </p>

      <div className="d-flex flex-column gap-3">
        {agencyFeedbackData.map((fb) => (
          <div key={fb.id} className="p-4 rounded-4 border bg-te-pearl">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
              <div>
                <h3 className="h6 mb-1">{fb.packageTitle}</h3>
                <small className="text-muted">
                  By <strong>{fb.guest}</strong> · {fb.date}
                </small>
              </div>
              <div className="d-flex align-items-center gap-3">
                <span className="small fw-semibold">
                  <FaStar className="me-1 text-te-gold" />
                  {fb.rating}.0
                </span>
                <StatusBadge status={fb.status} />
              </div>
            </div>
            <p className="small text-dark mb-0">“{fb.comment}”</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function AgencyDashboard() {
  const navItems = [
    { to: '/dashboard/agency', label: 'Overview & Packages', icon: <FaHome />, end: true },
    { to: '/dashboard/agency/packages/new', label: 'Add Package', icon: <FaPlusCircle /> },
    { to: '/dashboard/agency/packages/edit/pkg-munnar-mist-royal', label: 'Edit Package', icon: <FaEdit /> },
    { to: '/dashboard/agency/bookings', label: 'Manage Bookings', icon: <FaSuitcase /> },
    { to: '/dashboard/agency/feedback', label: 'Customer Feedback', icon: <FaCommentDots /> },
  ];

  return (
    <DashboardLayout
      portalTitle="Travel Agency Dashboard"
      roleLabel="Agency Portal"
      userName={agencyProfile.name}
      userSubtitle={agencyProfile.location}
      navItems={navItems}
    >
      <Routes>
        <Route index element={<AgencyOverview />} />
        <Route path="packages/new" element={<AgencyPackageForm mode="add" />} />
        <Route path="packages/edit/:id" element={<AgencyPackageForm mode="edit" />} />
        <Route path="bookings" element={<AgencyBookingsPage />} />
        <Route path="feedback" element={<AgencyFeedbackPage />} />
      </Routes>
    </DashboardLayout>
  );
}

