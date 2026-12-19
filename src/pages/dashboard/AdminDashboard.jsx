import { useState } from 'react';
import { Card, Col, ProgressBar, Row, Table } from 'react-bootstrap';
import { Link, Route, Routes } from 'react-router-dom';
import {
  FaBoxOpen,
  FaBuilding,
  FaChartBar,
  FaCheck,
  FaClock,
  FaCommentDots,
  FaHome,
  FaSuitcase,
  FaTimes,
  FaUsers,
} from 'react-icons/fa';
import DashboardLayout from '../../components/DashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import { agencies, packages } from '../../data/keralaData';
import {
  adminCustomers,
  adminDestinationDistribution,
  adminFeedbackModeration,
  adminMonthlyBookingsChart,
  adminStats,
  agencyBookingsData,
  pendingAgencies,
} from '../../data/dashboardData';

function AdminOverview() {
  const maxBookings = Math.max(...adminMonthlyBookingsChart.map((m) => m.bookings));

  return (
    <div className="d-flex flex-column gap-4">
      <Row className="g-4">
        {adminStats.map((stat, idx) => (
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
            <h2 className="h4 mb-0">Pending Agency Approvals</h2>
            <span className="small text-muted">
              Newly registered Kerala travel operators awaiting credential sign-off
            </span>
          </div>
          <Link to="/dashboard/admin/agencies" className="small fw-semibold text-te-teal">
            Manage All Agencies →
          </Link>
        </div>

        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Agency</th>
              <th>Location</th>
              <th>Tourism License</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Decision</th>
            </tr>
          </thead>
          <tbody className="small">
            {pendingAgencies.map((pa) => (
              <tr key={pa.id}>
                <td>
                  <strong className="d-block">{pa.name}</strong>
                  <small className="text-muted">{pa.contactPerson} · {pa.email}</small>
                </td>
                <td>{pa.location}</td>
                <td className="fw-medium">{pa.licenseNo}</td>
                <td>{pa.submittedOn}</td>
                <td><StatusBadge status={pa.status} /></td>
                <td>
                  <div className="d-flex gap-2">
                    <button type="button" className="btn btn-sm btn-success rounded-pill px-3">
                      <FaCheck size={10} /> Approve
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-danger rounded-pill px-3">
                      <FaTimes size={10} /> Decline
                    </button>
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

function AdminAgenciesPage() {
  const [tab, setTab] = useState('pending');

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="h3 mb-1">Agency Directory & Approvals</h2>
          <p className="small text-muted mb-0">
            Inspect verified Kerala partners and review incoming registrations.
          </p>
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            onClick={() => setTab('pending')}
            className={`btn btn-sm rounded-pill px-4 ${
              tab === 'pending' ? 'btn-te-gold' : 'btn-outline-primary'
            }`}
          >
            <FaClock size={11} className="me-1" /> Pending Approvals ({pendingAgencies.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('registered')}
            className={`btn btn-sm rounded-pill px-4 ${
              tab === 'registered' ? 'btn-primary' : 'btn-outline-primary'
            }`}
          >
            Registered Agencies ({agencies.length})
          </button>
        </div>
      </div>

      {tab === 'pending' ? (
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>ID</th>
              <th>Agency Name</th>
              <th>Contact</th>
              <th>Location</th>
              <th>License ID</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="small">
            {pendingAgencies.map((pa) => (
              <tr key={pa.id}>
                <td className="fw-semibold">{pa.id}</td>
                <td>
                  <strong>{pa.name}</strong>
                  <small className="d-block text-muted">{pa.packagesDrafted} packages drafted</small>
                </td>
                <td>
                  <span className="d-block">{pa.contactPerson}</span>
                  <small className="text-muted">{pa.email}</small>
                </td>
                <td>{pa.location}</td>
                <td>{pa.licenseNo}</td>
                <td><StatusBadge status={pa.status} /></td>
                <td>
                  <div className="d-flex gap-2">
                    <button type="button" className="btn btn-sm btn-success rounded-pill px-3">Approve</button>
                    <button type="button" className="btn btn-sm btn-outline-secondary rounded-pill px-3">Review</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Agency</th>
              <th>Location</th>
              <th>Specialty</th>
              <th>Packages</th>
              <th>Rating</th>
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
                <td>{a.specialty}</td>
                <td>{a.packagesOffered}</td>
                <td className="fw-semibold">{a.rating} ★</td>
                <td><StatusBadge status="Approved" /></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Card>
  );
}

function AdminCustomersPage() {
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
          {adminCustomers.map((c) => (
            <tr key={c.id}>
              <td className="fw-semibold">{c.id}</td>
              <td>
                <strong className="d-block">{c.name}</strong>
                <small className="text-muted">{c.email}</small>
              </td>
              <td>{c.city}</td>
              <td>{c.bookings}</td>
              <td className="fw-semibold">{c.totalSpend}</td>
              <td>{c.joined}</td>
              <td><StatusBadge status={c.status} /></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

function AdminPackagesPage() {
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
              <td className="fw-semibold">₹{p.price.toLocaleString('en-IN')}</td>
              <td>{p.rating} ★</td>
              <td><StatusBadge status="Active" /></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

function AdminBookingsPage() {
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
          {agencyBookingsData.map((b) => (
            <tr key={b.id}>
              <td className="fw-semibold">{b.id}</td>
              <td>{b.customer}</td>
              <td>{b.packageTitle}</td>
              <td>{b.travelDate}</td>
              <td>{b.guests}</td>
              <td className="fw-semibold">₹{b.totalAmount.toLocaleString('en-IN')}</td>
              <td><StatusBadge status={b.status} /></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

function AdminFeedbackPage() {
  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Feedback & Review Moderation</h2>
      <p className="small text-muted mb-4">Curate featured testimonials and moderate guest submissions.</p>
      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Package & Agency</th>
            <th>Excerpt</th>
            <th>Rating</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody className="small">
          {adminFeedbackModeration.map((f) => (
            <tr key={f.id}>
              <td className="fw-semibold">{f.id}</td>
              <td>
                <strong className="d-block">{f.customer}</strong>
                <small className="text-muted">{f.date}</small>
              </td>
              <td>
                <strong className="d-block">{f.packageTitle}</strong>
                <small className="text-muted">{f.agencyName}</small>
              </td>
              <td style={{ maxWidth: '280px' }}>“{f.excerpt}”</td>
              <td className="fw-semibold">{f.rating} ★</td>
              <td><StatusBadge status={f.status} /></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

export default function AdminDashboard() {
  const navItems = [
    { to: '/dashboard/admin', label: 'Dashboard Overview', icon: <FaHome />, end: true },
    { to: '/dashboard/admin/agencies', label: 'Agencies & Approvals', icon: <FaBuilding /> },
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
