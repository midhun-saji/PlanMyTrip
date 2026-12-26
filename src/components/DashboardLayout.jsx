import { useState } from 'react';
import { Badge, Offcanvas } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaBars, FaExternalLinkAlt, FaSignOutAlt } from 'react-icons/fa';
import { logout } from '../store/slices/authSlice';
import BrandLogo from './BrandLogo';

export default function DashboardLayout({
  portalTitle,
  roleLabel,
  userName,
  userSubtitle,
  navItems,
  children,
}) {
  const [showMobile, setShowMobile] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignOut = () => {
    dispatch(logout());
    navigate('/login');
  };

  const sidebarBody = (
    <div className="d-flex flex-column h-100">
      <BrandLogo subtitle="Kerala Portal" className="mb-4" />

      <div className="mb-4">
        <Badge
          pill
          bg="info"
          className="bg-opacity-15 text-te-aqua border border-info border-opacity-25 text-uppercase px-3 py-2"
          style={{ fontSize: '0.7rem', letterSpacing: '0.12em' }}
        >
          {roleLabel}
        </Badge>
      </div>

      <nav className="flex-grow-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setShowMobile(false)}
            className={({ isActive }) =>
              `te-dash-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 mb-1 ${
                isActive ? 'active shadow-sm' : ''
              }`
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-3 mt-3 border-top border-light border-opacity-10">
        <div className="small text-light text-opacity-75 mb-3 px-2">
          <strong className="d-block text-white">{userName}</strong>
          <span style={{ fontSize: '0.76rem' }}>{userSubtitle}</span>
        </div>

        <Link
          to="/"
          className="te-dash-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 mb-1 small"
        >
          <FaExternalLinkAlt size={13} />
          <span>Public Website</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="btn btn-link text-decoration-none te-dash-link d-flex align-items-center gap-3 px-3 py-2 rounded-3 small text-te-gold w-100 text-start"
        >
          <FaSignOutAlt size={13} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="d-flex flex-column flex-lg-row min-vh-100 bg-te-pearl">
      <aside
        className="bg-te-navy text-white d-none d-lg-flex flex-column p-4 sticky-top vh-100 overflow-auto flex-shrink-0"
        style={{ width: '270px' }}
      >
        {sidebarBody}
      </aside>

      <Offcanvas
        show={showMobile}
        onHide={() => setShowMobile(false)}
        className="bg-te-navy text-white"
        style={{ width: '280px' }}
      >
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title className="font-serif">Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>{sidebarBody}</Offcanvas.Body>
      </Offcanvas>

      <div className="flex-grow-1 min-w-0 d-flex flex-column">
        <header className="bg-white border-bottom px-3 px-lg-4 py-3 d-flex align-items-center justify-content-between gap-3 sticky-top z-2">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              onClick={() => setShowMobile(true)}
              className="btn btn-light border d-lg-none p-2 lh-1"
              aria-label="Open navigation"
            >
              <FaBars />
            </button>
            <div>
              <h1 className="h4 mb-0">{portalTitle}</h1>
              <span className="small text-muted d-none d-sm-inline">
                TravelEase Kerala
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="btn btn-outline-primary rounded-pill btn-sm px-4 py-2 d-inline-flex align-items-center gap-2"
          >
            <FaSignOutAlt size={13} />
            <span>Logout</span>
          </button>
        </header>

        <main className="p-3 p-lg-4 flex-grow-1">{children}</main>
      </div>
    </div>
  );
}
