import { useState } from 'react';
import { Alert, Card, Col, Form, InputGroup, ProgressBar, Row, Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Route, Routes } from 'react-router-dom';
import {
  FaBoxOpen,
  FaBuilding,
  FaChartBar,
  FaCommentDots,
  FaEye,
  FaEyeSlash,
  FaHome,
  FaPlusCircle,
  FaSuitcase,
  FaTrash,
  FaUsers,
} from 'react-icons/fa';
import DashboardLayout from '../../components/DashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import {
  adminDestinationDistribution,
  adminMonthlyBookingsChart,
} from '../../data/dashboardData';
import {
  addAgencyByAdmin,
  deletePackage,
  removeAgency,
  toggleAgencyAccess,
} from '../../store/slices/catalogSlice';
import { deleteFeedback } from '../../store/slices/feedbackSlice';

function AdminOverview() {
  const { agencies, packages } = useSelector((state) => state.catalog);
  const bookings = useSelector((state) => state.bookings.items);
  const customers = useSelector((state) => state.users.customers);

  const activeAgencies = agencies.filter(
    (a) => a.status === 'Active' || a.status === 'Approved'
  );
  const suspendedCount = agencies.filter((a) => a.status === 'Suspended').length;
  const maxBookings = Math.max(...adminMonthlyBookingsChart.map((m) => m.bookings));
  const totalVolume = bookings.reduce((s, b) => s + Number(b.amount || 0), 0);

  const liveStats = [
    {
      label: 'Registered Customers',
      value: customers.length.toLocaleString('en-IN'),
      change: 'Active TravelEase accounts',
    },
    {
      label: 'Registered Agencies',
      value: String(activeAgencies.length),
      change: suspendedCount > 0 ? `${suspendedCount} Suspended` : 'Authorized Portal Access',
    },
    {
      label: 'Curated Packages',
      value: String(packages.length),
      change: 'Across 8 Destinations',
    },
    {
      label: 'Platform Bookings',
      value: String(bookings.length),
      change: `₹${(totalVolume / 100000).toFixed(1)}L Volume`,
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <Row className="g-4">
        {liveStats.map((stat, idx) => (
          <Col key={stat.label} sm={6} xl={3}>
            <Card className="border rounded-4 shadow-sm p-4 h-100 te-hover-lift">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <span className="small text-muted fw-medium">{stat.label}</span>
                <span
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-te-teal fs-5"
                  style={{ width: '44px', height: '44px', backgroundColor: 'rgba(8,127,149,0.1)' }}
                >
                  {idx === 0 && <FaUsers />}
                  {idx === 1 && <FaBuilding />}
                  {idx === 2 && <FaBoxOpen />}
                  {idx === 3 && <FaSuitcase />}
                </span>
              </div>
              <div className="font-serif fs-2 fw-bold" style={{ color: '#073B5C' }}>
                {stat.value}
              </div>
              <span className="small text-muted">{stat.change}</span>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="g-4">
        <Col lg={7}>
          <Card className="border rounded-4 shadow-sm p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div>
                <h2 className="h4 mb-0">Monthly Kerala Bookings Trend</h2>
                <span className="small text-muted">July – December 2026 booking volume</span>
              </div>
              <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                <FaChartBar size={11} className="me-1" /> Peak Season Growth
              </span>
            </div>

            <div className="te-chart-bars justify-content-between">
              {adminMonthlyBookingsChart.map((item) => {
                const heightPct = Math.round((item.bookings / maxBookings) * 100);
                return (
                  <div
                    key={item.month}
                    className="flex-fill d-flex flex-column align-items-center justify-content-end h-100"
                  >
                    <span className="small fw-semibold mb-2" style={{ color: '#073B5C', fontSize: '0.76rem' }}>
                      {item.bookings}
                    </span>
                    <div
                      className="te-chart-bar-fill"
                      style={{ height: `${heightPct}%` }}
                      title={`${item.month}: ${item.bookings} bookings (₹${item.revenue}L)`}
                    />
                    <span className="small text-muted mt-2">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>

        <Col lg={5}>
          <Card className="border rounded-4 shadow-sm p-4 h-100">
            <h2 className="h4 mb-1">Destination Share</h2>
            <p className="small text-muted mb-4">Booking distribution across Kerala regions</p>

            <div className="d-flex flex-column gap-3">
              {adminDestinationDistribution.map((dest) => (
                <div key={dest.name}>
                  <div className="d-flex justify-content-between small mb-1">
                    <strong style={{ color: '#073B5C' }}>{dest.name}</strong>
                    <span className="text-muted">{dest.share}%</span>
                  </div>
                  <ProgressBar style={{ height: '9px', backgroundColor: '#F3F7F4' }}>
                    <ProgressBar now={dest.share} style={{ backgroundColor: dest.color }} />
                  </ProgressBar>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      <Card className="border rounded-4 shadow-sm p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <h2 className="h4 mb-0">Registered Agencies</h2>
            <span className="small text-muted">
              Only agencies in this list can log in and access the Agency Dashboard
            </span>
          </div>
          <Link to="/dashboard/admin/agencies" className="btn btn-primary btn-sm rounded-pill px-4">
            <FaPlusCircle className="me-1" size={11} /> Add / Manage Agencies
          </Link>
        </div>

        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Agency</th>
              <th>Location</th>
              <th>Tourism License</th>
              <th>Contact</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody className="small">
            {agencies.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong className="d-block">{a.name}</strong>
                  <small className="text-muted">{a.contactEmail}</small>
                </td>
                <td>{a.location}</td>
                <td className="fw-medium">{a.licenseNo}</td>
                <td>{a.contactPerson || a.phone}</td>
                <td><StatusBadge status={a.status || 'Active'} /></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

function AdminAgenciesPage() {
  const dispatch = useDispatch();
  const { agencies, packages } = useSelector((state) => state.catalog);

  const [showAddForm, setShowAddForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Fort Kochi, Ernakulam');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  const handleAddAgency = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedbackMsg(null);
    const res = await dispatch(
      addAgencyByAdmin({
        name,
        location,
        contactPerson,
        contactEmail,
        phone,
        licenseNo,
        specialty,
        password,
      })
    );
    setSubmitting(false);

    if (addAgencyByAdmin.fulfilled.match(res)) {
      setFeedbackMsg({
        type: 'success',
        text: `Agency "${name}" added! They can now sign in at /login using ${contactEmail} to access the Agency Dashboard.`,
      });
      setName('');
      setContactPerson('');
      setPhone('');
      setLicenseNo('');
      setSpecialty('');
      setContactEmail('');
      setPassword('');
      setShowAddForm(false);
    } else {
      setFeedbackMsg({
        type: 'danger',
        text: res.payload || 'Unable to register agency.',
      });
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {feedbackMsg && (
        <Alert
          variant={feedbackMsg.type}
          dismissible
          onClose={() => setFeedbackMsg(null)}
          className="rounded-4 small mb-0"
        >
          {feedbackMsg.text}
        </Alert>
      )}

      <Card className="border rounded-4 shadow-sm p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="h3 mb-1">Registered Agencies ({agencies.length})</h2>
            <p className="small text-muted mb-0">
              Add authorized Kerala travel agencies and control their Agency Dashboard access.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="btn btn-primary rounded-pill px-4 d-inline-flex align-items-center gap-2"
          >
            <FaPlusCircle size={13} />
            <span>{showAddForm ? 'Close Form' : 'Add Registered Agency'}</span>
          </button>
        </div>

        {showAddForm && (
          <div className="p-4 rounded-4 border bg-te-pearl mb-4">
            <h3 className="h5 mb-3">Register New Travel Agency</h3>
            <Form onSubmit={handleAddAgency}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Agency Name</Form.Label>
                    <Form.Control
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Kannur Coastal Voyages"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Base City / Location</Form.Label>
                    <Form.Control
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Kannur, North Kerala"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Contact Person</Form.Label>
                    <Form.Control
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="e.g. Arjun Nair"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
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
                <Col md={4}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Tourism License No.</Form.Label>
                    <Form.Control
                      value={licenseNo}
                      onChange={(e) => setLicenseNo(e.target.value)}
                      placeholder="KRL-TOUR-2026-101"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Specialty & Description</Form.Label>
                    <Form.Control
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder="e.g. Heritage stays & North Kerala beach retreats"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Agency Login Email</Form.Label>
                    <Form.Control
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="agency@example.com"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Agency Login Password</Form.Label>
                    <InputGroup>
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        className="border-end-0"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create login password"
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
                <Col xs={12} className="pt-2 d-flex gap-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-te-gold rounded-pill px-4"
                  >
                    {submitting ? 'Adding Agency...' : 'Save & Grant Agency Access'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="btn btn-outline-primary rounded-pill px-4"
                  >
                    Cancel
                  </button>
                </Col>
              </Row>
            </Form>
          </div>
        )}

        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Agency</th>
              <th>Location</th>
              <th>Specialty & License</th>
              <th>Packages</th>
              <th>Rating</th>
              <th>Access Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="small">
            {agencies.map((a) => {
              const isActive = a.status === 'Active' || a.status === 'Approved';
              return (
                <tr key={a.id}>
                  <td>
                    <strong className="d-block">{a.name}</strong>
                    <small className="text-muted">{a.contactEmail}</small>
                  </td>
                  <td>{a.location}</td>
                  <td>
                    <span className="d-block">{a.specialty}</span>
                    <small className="text-muted">{a.licenseNo}</small>
                  </td>
                  <td>{packages.filter((p) => p.agencyId === a.id).length}</td>
                  <td className="fw-semibold">{a.rating} ★</td>
                  <td><StatusBadge status={isActive ? 'Active' : 'Suspended'} /></td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            toggleAgencyAccess({
                              id: a.id,
                              status: isActive ? 'Suspended' : 'Active',
                            })
                          )
                        }
                        className={`btn btn-sm rounded-pill px-3 ${
                          isActive ? 'btn-outline-warning' : 'btn-outline-success'
                        }`}
                      >
                        {isActive ? 'Suspend' : 'Enable'}
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch(removeAgency(a.id))}
                        className="btn btn-outline-danger rounded-pill btn-sm px-2"
                        aria-label={`Remove ${a.name}`}
                        title="Remove agency and revoke access"
                      >
                        <FaTrash size={11} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

function AdminCustomersPage() {
  const customers = useSelector((state) => state.users.customers);

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Registered Customers</h2>
      <p className="small text-muted mb-4">Overview of active travelers on TravelEase Kerala.</p>
      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>Customer ID</th>
            <th>Traveller</th>
            <th>City</th>
            <th>Bookings</th>
            <th>Total Spend</th>
            <th>Joined</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody className="small">
          {customers.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center text-muted py-4">
                No registered customers yet. New travellers can register via Customer Registration.
              </td>
            </tr>
          ) : (
            customers.map((c) => (
              <tr key={c.id}>
                <td className="fw-semibold">{c.id}</td>
                <td>
                  <strong className="d-block">{c.name}</strong>
                  <small className="text-muted">{c.email}</small>
                </td>
                <td>{c.city}</td>
                <td>{c.bookings ?? 0}</td>
                <td className="fw-semibold">{c.totalSpend || '₹0'}</td>
                <td>{c.joined || c.memberSince}</td>
                <td><StatusBadge status={c.status || 'Active'} /></td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Card>
  );
}

function AdminPackagesPage() {
  const dispatch = useDispatch();
  const packages = useSelector((state) => state.catalog.packages);

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Platform Package Management</h2>
      <p className="small text-muted mb-4">All curated Kerala tour packages across partner agencies.</p>
      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>Package</th>
            <th>Agency</th>
            <th>Destination</th>
            <th>Duration</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="small">
          {packages.map((p) => (
            <tr key={p.id}>
              <td>
                <strong className="d-block">{p.title}</strong>
                <small className="text-muted">{p.travelType}</small>
              </td>
              <td>{p.agencyName}</td>
              <td>{p.destination}</td>
              <td>{p.duration}</td>
              <td className="fw-semibold">₹{Number(p.price).toLocaleString('en-IN')}</td>
              <td>{p.rating} ★</td>
              <td><StatusBadge status={p.status || 'Active'} /></td>
              <td>
                <button
                  type="button"
                  onClick={() => dispatch(deletePackage(p.id))}
                  className="btn btn-outline-danger rounded-pill btn-sm px-2"
                  aria-label={`Delete ${p.title}`}
                >
                  <FaTrash size={11} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

function AdminBookingsPage() {
  const bookings = useSelector((state) => state.bookings.items);

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Platform Booking Overview</h2>
      <p className="small text-muted mb-4">Consolidated booking activity across all agencies.</p>
      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>Ref</th>
            <th>Customer</th>
            <th>Package</th>
            <th>Departure</th>
            <th>Guests</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody className="small">
          {bookings.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center text-muted py-4">
                No bookings yet across partner agencies.
              </td>
            </tr>
          ) : (
            bookings.map((b) => (
              <tr key={b.id}>
                <td className="fw-semibold">{b.id}</td>
                <td>{b.customerName}</td>
                <td>{b.packageTitle}</td>
                <td>{b.travelDates}</td>
                <td>{b.guests}</td>
                <td className="fw-semibold">₹{Number(b.amount).toLocaleString('en-IN')}</td>
                <td><StatusBadge status={b.status} /></td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Card>
  );
}

function AdminFeedbackPage() {
  const dispatch = useDispatch();
  const feedbackItems = useSelector((state) => state.feedback.items);

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Customer Feedback</h2>
      <p className="small text-muted mb-4">View guest reviews across packages or delete a review.</p>
      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Package & Agency</th>
            <th>Excerpt</th>
            <th>Rating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="small">
          {feedbackItems.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center text-muted py-4">
                No customer feedback available yet.
              </td>
            </tr>
          ) : (
            feedbackItems.map((f) => (
              <tr key={f.id}>
                <td className="fw-semibold">{f.id}</td>
                <td>
                  <strong className="d-block">{f.customerName}</strong>
                  <small className="text-muted">{f.date}</small>
                </td>
                <td>
                  <strong className="d-block">{f.packageTitle}</strong>
                  <small className="text-muted">{f.agencyName}</small>
                </td>
                <td style={{ maxWidth: '280px' }}>“{f.comment}”</td>
                <td className="fw-semibold">{f.rating} ★</td>
                <td>
                  <button
                    type="button"
                    onClick={() => dispatch(deleteFeedback(f.id))}
                    className="btn btn-outline-danger rounded-pill btn-sm px-3 d-inline-flex align-items-center gap-1"
                    aria-label="Delete review"
                  >
                    <FaTrash size={11} /> Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Card>
  );
}

export default function AdminDashboard() {
  const navItems = [
    { to: '/dashboard/admin', label: 'Dashboard Overview', icon: <FaHome />, end: true },
    { to: '/dashboard/admin/agencies', label: 'Registered Agencies', icon: <FaBuilding /> },
    { to: '/dashboard/admin/customers', label: 'Customer List', icon: <FaUsers /> },
    { to: '/dashboard/admin/packages', label: 'Package Management', icon: <FaBoxOpen /> },
    { to: '/dashboard/admin/bookings', label: 'Booking Overview', icon: <FaSuitcase /> },
    { to: '/dashboard/admin/feedback', label: 'Feedback Management', icon: <FaCommentDots /> },
  ];

  return (
    <DashboardLayout
      portalTitle="Platform Admin Dashboard"
      roleLabel="Admin Control"
      userName="TravelEase Administration"
      userSubtitle="Kochi Headquarters"
      navItems={navItems}
    >
      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="agencies" element={<AdminAgenciesPage />} />
        <Route path="customers" element={<AdminCustomersPage />} />
        <Route path="packages" element={<AdminPackagesPage />} />
        <Route path="bookings" element={<AdminBookingsPage />} />
        <Route path="feedback" element={<AdminFeedbackPage />} />
      </Routes>
    </DashboardLayout>
  );
}
