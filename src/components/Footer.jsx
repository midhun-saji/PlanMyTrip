import { Badge, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-te-navy text-light pt-5 pb-4">
      <Container className="pt-3">
        <Row className="gy-4 pb-5 border-bottom border-light border-opacity-10">
          <Col lg={4} md={6}>
            <BrandLogo subtitle="Discover the Beauty of Kerala" className="mb-3" />
            <p className="small text-light text-opacity-75 pe-lg-4 mt-2 mb-4">
              A curated gateway to God’s Own Country—connecting discerning travellers with
              Kerala’s finest boutique travel agencies, serene backwaters, misty tea highlands,
              and coastal sanctuaries.
            </p>
            <div className="d-flex gap-2">
              {[
                { icon: <FaInstagram />, label: 'Instagram' },
                { icon: <FaFacebookF />, label: 'Facebook' },
                { icon: <FaYoutube />, label: 'YouTube' },
                { icon: <FaLinkedinIn />, label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={`#${s.label.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  className="btn btn-outline-light btn-sm rounded-circle d-inline-flex align-items-center justify-content-center border-opacity-25"
                  style={{ width: '38px', height: '38px' }}
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </Col>

          <Col lg={2} sm={6}>
            <h6 className="font-sans text-te-gold text-uppercase small fw-semibold mb-3" style={{ letterSpacing: '0.14em' }}>
              Useful Links
            </h6>
            <Link to="/" className="te-footer-link">Home</Link>
            <Link to="/destinations" className="te-footer-link">Destinations</Link>
            <Link to="/packages" className="te-footer-link">Tour Packages</Link>
            <Link to="/agencies" className="te-footer-link">Partner Agencies</Link>
            <Link to="/about" className="te-footer-link">About Us</Link>
            <Link to="/contact" className="te-footer-link">Contact</Link>
          </Col>

          <Col lg={2} sm={6}>
            <h6 className="font-sans text-te-gold text-uppercase small fw-semibold mb-3" style={{ letterSpacing: '0.14em' }}>
              Top Destinations
            </h6>
            <Link to="/packages?destination=Munnar" className="te-footer-link">Munnar Highlands</Link>
            <Link to="/packages?destination=Alleppey" className="te-footer-link">Alleppey Backwaters</Link>
            <Link to="/packages?destination=Wayanad" className="te-footer-link">Wayanad Rainforest</Link>
            <Link to="/packages?destination=Thekkady" className="te-footer-link">Thekkady Wildlife</Link>
            <Link to="/packages?destination=Kochi" className="te-footer-link">Fort Kochi</Link>
            <Link to="/packages?destination=Varkala" className="te-footer-link">Varkala Cliffs</Link>
          </Col>

          <Col lg={4} md={6}>
            <h6 className="font-sans text-te-gold text-uppercase small fw-semibold mb-3" style={{ letterSpacing: '0.14em' }}>
              Contact & Portals
            </h6>
            <div className="d-flex align-items-start gap-2 small mb-2 text-light text-opacity-75">
              <FaMapMarkerAlt className="mt-1 text-te-gold flex-shrink-0" />
              <span>Marine Drive Promenade, Ernakulam, Kochi 682031, Kerala, India</span>
            </div>
            <div className="d-flex align-items-center gap-2 small mb-2 text-light text-opacity-75">
              <FaPhoneAlt className="text-te-gold flex-shrink-0" />
              <span>+91 484 290 8844</span>
            </div>
            <div className="d-flex align-items-center gap-2 small mb-4 text-light text-opacity-75">
              <FaEnvelope className="text-te-gold flex-shrink-0" />
              <span>concierge@traveleasekerala.com</span>
            </div>

            <div className="pt-3 border-top border-light border-opacity-10">
              <span className="d-block text-uppercase fw-semibold text-te-aqua mb-2" style={{ letterSpacing: '0.12em', fontSize: '0.68rem' }}>
                UI Dashboard Previews
              </span>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/dashboard/customer">
                  <Badge pill bg="light" className="bg-opacity-10 text-light fw-normal px-3 py-2">Customer</Badge>
                </Link>
                <Link to="/dashboard/agency">
                  <Badge pill bg="light" className="bg-opacity-10 text-light fw-normal px-3 py-2">Agency</Badge>
                </Link>
                <Link to="/dashboard/admin">
                  <Badge pill bg="light" className="bg-opacity-10 text-light fw-normal px-3 py-2">Admin</Badge>
                </Link>
              </div>
            </div>
          </Col>
        </Row>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 gap-2 small text-light text-opacity-50">
          <span>© 2026 TravelEase Kerala. Crafted for curated regional tourism.</span>
          <div className="d-flex gap-3">
            <Link to="/login" className="text-light text-opacity-50">Login</Link>
            <Link to="/register/customer" className="text-light text-opacity-50">Customer Sign Up</Link>
            <Link to="/register/agency" className="text-light text-opacity-50">Agency Partner</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
