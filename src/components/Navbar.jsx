import { useEffect, useState } from 'react';
import { Container, Nav, Navbar as BsNavbar } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { logout } from '../store/slices/authSlice';
import BrandLogo from './BrandLogo';

const HERO_ROUTES = ['/', '/destinations', '/packages', '/agencies', '/about', '/contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const useSolid = scrolled || !HERO_ROUTES.includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setExpanded(false);
  }, [pathname]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <BsNavbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      className={`te-navbar ${useSolid ? 'te-navbar-solid py-2' : 'te-navbar-transparent py-3'}`}
    >
      <Container>
        <BrandLogo />

        <BsNavbar.Toggle
          aria-controls="travelease-navbar"
          className="border-0 text-white shadow-none p-2"
        >
          {expanded ? <FaTimes size={20} /> : <FaBars size={20} />}
        </BsNavbar.Toggle>

        <BsNavbar.Collapse id="travelease-navbar">
          <Nav className="mx-auto align-items-lg-center gap-lg-1">
            <Nav.Link as={NavLink} to="/" end className="te-nav-link fw-medium px-3">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/destinations" className="te-nav-link fw-medium px-3">
              Destinations
            </Nav.Link>
            <Nav.Link as={NavLink} to="/packages" className="te-nav-link fw-medium px-3">
              Tour Packages
            </Nav.Link>
            <Nav.Link as={NavLink} to="/agencies" className="te-nav-link fw-medium px-3">
              Agencies
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className="te-nav-link fw-medium px-3">
              About Us
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className="te-nav-link fw-medium px-3">
              Contact
            </Nav.Link>
          </Nav>

          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 mt-3 mt-lg-0">
            {user ? (
              <>
                <Link
                  to={`/dashboard/${user.role}`}
                  className="btn btn-te-gold rounded-pill btn-sm px-4 py-2"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-outline-light rounded-pill btn-sm px-4 py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light rounded-pill btn-sm px-4 py-2">
                  Login
                </Link>
                <Link to="/register/customer" className="btn btn-te-gold rounded-pill btn-sm px-4 py-2">
                  Register
                </Link>
              </>
            )}
          </div>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
