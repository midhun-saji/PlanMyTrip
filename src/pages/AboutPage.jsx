import { Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBalanceScale, FaCompass, FaHandshake, FaShieldAlt } from 'react-icons/fa';

const PILLARS = [
  
  {
    icon: <FaCompass />,
    title: '100% Kerala Focus',
    text: 'Deep regional storytelling across highlands, backwaters, wildlife sanctuaries, and coasts.',
  },
  {
    icon: <FaBalanceScale />,
    title: 'Clear Package Details',
    text: 'Review stays, meals, transport, and transparent pricing across boutique agencies effortlessly.',
  },
  {
    icon: <FaHandshake />,
    title: 'Local Curators',
    text: 'Empowering independent Kerala tour operators with an elevated digital storefront.',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Verified Standards',
    text: 'Every partner agency undergoes administrative onboarding review before publishing packages.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section
        className="te-page-banner position-relative d-flex align-items-end text-white"
        style={{ backgroundImage: 'url(/images/kumarakom.jpg)' }}
      >
        <Container className="position-relative z-2">
          <Row>
            <Col lg={8}>
              <span className="te-eyebrow text-te-aqua">Our Story & Vision</span>
              <h1 className="display-5 fw-bold text-white mb-3">Curating Kerala’s Finest Journeys</h1>
              <p className="lead text-light text-opacity-90 mb-0">
                TravelEase unites Kerala’s boutique travel curators onto one calm, editorial
                platform—designed to help travelers discover authentic journeys.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="te-section bg-white">
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={6}>
              <div className="rounded-4 overflow-hidden shadow" style={{ height: '420px' }}>
                <img
                  src="/images/culture.jpg"
                  alt="Kerala heritage artistry"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </Col>
            <Col lg={6}>
              <span className="te-eyebrow">Crafted in Kochi</span>
              <h2 className="display-6 fw-semibold mb-3">Beyond Generic Tour Portals</h2>
              <p className="text-muted mb-3">
                Planning a journey across Kerala often meant sifting through dozens of disconnected
                brochures or opaque itineraries. TravelEase was envisioned as a serene alternative:
                an editorial travel marketplace dedicated exclusively to Kerala.
              </p>
              <p className="text-muted mb-4">
                Whether you seek a mist-wrapped planter’s bungalow in Munnar, a private kettuvallam
                along Alleppey’s golden canals, or an Ayurvedic cliff retreat in Varkala, TravelEase
                connects you directly with verified local specialists.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/destinations" className="btn btn-primary rounded-pill px-4 py-2">
                  Explore Destinations <FaArrowRight size={12} />
                </Link>
                <Link to="/register/agency" className="btn btn-outline-primary rounded-pill px-4 py-2">
                  Partner as an Agency
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="te-section bg-te-pearl">
        <Container>
          <Row className="g-4">
            {PILLARS.map((item) => (
              <Col md={6} lg={3} key={item.title}>
                <Card className="border rounded-4 p-4 shadow-sm h-100 te-hover-lift">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 text-te-teal mb-3 fs-4"
                    style={{ width: '54px', height: '54px', backgroundColor: 'rgba(85, 198, 206, 0.16)' }}
                  >
                    {item.icon}
                  </div>
                  <h3 className="h5">{item.title}</h3>
                  <p className="small text-muted mb-0">{item.text}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}
