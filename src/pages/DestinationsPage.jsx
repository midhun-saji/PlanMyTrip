import { useState } from 'react';
import { Badge, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaMountain,
} from 'react-icons/fa';
import { useSelector } from 'react-redux';

export default function DestinationsPage() {
  const { destinations, packages } = useSelector((state) => state.catalog);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState('/images/munnar.jpg');
  const [regionFilter, setRegionFilter] = useState('All');

  const galleryShowcase = [
    { label: 'Munnar Tea Valleys', src: '/images/munnar.jpg' },
    { label: 'Alleppey Backwaters', src: '/images/alleppey.jpg' },
    { label: 'Athirappilly Waterfalls', src: '/images/waterfall.jpg' },
    { label: 'Varkala Red Cliffs', src: '/images/varkala.jpg' },
    { label: 'Fort Kochi Dusk', src: '/images/kochi.jpg' },
    { label: 'Thekkady Wildlife', src: '/images/thekkady.jpg' },
  ];

  const categories = [
    'All',
    'Hill Station Escapes',
    'Backwater Experiences',
    'Beach Holidays',
    'Wildlife and Nature',
    'Adventure Trips',
    'Cultural Experiences',
  ];

  const filteredDestinations =
    regionFilter === 'All'
      ? destinations
      : destinations.filter((d) => d.experienceType === regionFilter);

  return (
    <>
      <section
        className="te-page-banner position-relative d-flex align-items-end text-white"
        style={{ backgroundImage: 'url(/images/wayanad.jpg)' }}
      >
        <Container className="position-relative z-2">
          <Row>
            <Col lg={8}>
              <span className="te-eyebrow text-te-aqua">Destination Discovery</span>
              <h1 className="display-5 fw-bold text-white mb-3">
                Landscapes of God’s Own Country
              </h1>
              <p className="lead text-light text-opacity-90 mb-0" style={{ maxWidth: '640px' }}>
                From misty Western Ghats tea plantations to tranquil Vembanad lagoons and
                sculpted Arabian Sea cliffs—discover Kerala’s iconic regions in depth.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5 bg-white border-bottom">
        <Container>
          <Row className="align-items-center mb-4">
            <Col md={7}>
              <span className="te-eyebrow">Visual Anthology</span>
              <h2 className="h2 mb-0">Kerala Destination Gallery</h2>
            </Col>
            <Col md={5} className="text-md-end mt-2 mt-md-0">
              <span className="small text-muted">Select a frame to inspect Kerala’s landscapes</span>
            </Col>
          </Row>

          <Row className="g-4 align-items-stretch">
            <Col lg={8}>
              <div
                className="rounded-4 overflow-hidden shadow-sm h-100"
                style={{ minHeight: '380px', maxHeight: '460px' }}
              >
                <img
                  src={selectedGalleryImg}
                  alt="Kerala destination highlight"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </Col>
            <Col lg={4}>
              <Row className="g-3 h-100">
                {galleryShowcase.map((item) => (
                  <Col xs={6} key={item.label}>
                    <button
                      type="button"
                      onClick={() => setSelectedGalleryImg(item.src)}
                      className="p-0 border-0 rounded-3 overflow-hidden position-relative w-100 h-100"
                      style={{
                        minHeight: '115px',
                        outline:
                          selectedGalleryImg === item.src
                            ? '3px solid #D9AD69'
                            : '1px solid rgba(7,59,92,0.1)',
                      }}
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className="w-100 h-100 object-fit-cover"
                      />
                      <span
                        className="position-absolute bottom-0 start-0 end-0 px-2 py-1 text-white text-start te-scrim-bottom"
                        style={{ fontSize: '0.7rem', fontWeight: 500 }}
                      >
                        {item.label}
                      </span>
                    </button>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="te-section bg-te-pearl">
        <Container>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">
            <div>
              <span className="te-eyebrow">8 Signature Places</span>
              <h2 className="display-6 fw-semibold mb-0">Explore by Destination</h2>
            </div>

            <div className="d-flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRegionFilter(cat)}
                  className={`btn btn-sm rounded-pill px-3 py-2 ${
                    regionFilter === cat ? 'btn-primary' : 'btn-outline-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <Row className="g-4">
            {filteredDestinations.map((dest) => {
              const destPackageCount = packages.filter(
                (pkg) =>
                  pkg.destination === dest.name && (!pkg.status || pkg.status === 'Published')
              ).length;
              return (
              <Col key={dest.id} lg={6}>
                <Card className="border rounded-4 overflow-hidden shadow-sm h-100">
                  <div className="position-relative" style={{ height: '290px' }}>
                    <Card.Img
                      src={dest.image}
                      alt={dest.name}
                      className="w-100 h-100 object-fit-cover rounded-0"
                      loading="lazy"
                    />
                    <Badge
                      pill
                      bg="primary"
                      className="position-absolute top-0 start-0 m-3 px-3 py-2"
                    >
                      {dest.region}
                    </Badge>
                    <Badge
                      pill
                      bg="warning"
                      text="dark"
                      className="position-absolute bottom-0 end-0 m-3 px-3 py-2"
                    >
                      {destPackageCount} {destPackageCount === 1 ? 'Package' : 'Packages'}
                    </Badge>
                  </div>

                  <Card.Body className="p-4 d-flex flex-column">
                    <h3 className="h3 mb-1">{dest.name}</h3>
                    <p className="small fw-medium text-te-teal mb-2">{dest.tagline}</p>
                    <p className="small text-muted mb-3">{dest.fullDescription}</p>

                    <div className="d-flex flex-wrap gap-3 small text-muted pb-3 mb-3 border-bottom">
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaCalendarAlt className="text-te-teal" />
                        Best: <strong className="text-dark">{dest.bestTime}</strong>
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaMountain className="text-te-teal" />
                        {dest.altitude}
                      </span>
                    </div>

                    <div className="mb-4">
                      <span
                        className="d-block text-uppercase small fw-semibold mb-2"
                        style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}
                      >
                        Popular Attractions
                      </span>
                      <Row className="g-2">
                        {dest.attractions.map((attr) => (
                          <Col sm={6} key={attr}>
                            <div className="d-flex align-items-start gap-2 small text-muted">
                              <FaCheckCircle className="mt-1 flex-shrink-0 text-te-teal" size={12} />
                              <span>{attr}</span>
                            </div>
                          </Col>
                        ))}
                      </Row>
                    </div>

                    <div className="mt-auto d-flex align-items-center justify-content-between pt-2">
                      <span className="small text-muted d-inline-flex align-items-center gap-1">
                        <FaMapMarkerAlt className="text-te-gold" />
                        {dest.experienceType}
                      </span>
                      <Link
                        to={`/packages?destination=${encodeURIComponent(dest.name)}`}
                        className="btn btn-primary rounded-pill px-4"
                      >
                        <span>Explore Packages</span>
                        <FaArrowRight size={12} />
                      </Link>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              );
            })}
          </Row>
        </Container>
      </section>
    </>
  );
}
