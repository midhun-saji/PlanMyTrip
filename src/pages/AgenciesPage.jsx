import { useSelector } from 'react-redux';
import { Badge, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt, FaStar } from 'react-icons/fa';

export default function AgenciesPage() {
  const { agencies, packages } = useSelector((state) => state.catalog);
  const approvedAgencies = agencies.filter(
    (a) => !a.status || a.status === 'Active' || a.status === 'Approved'
  );
  const publishedPackages = packages.filter((p) => !p.status || p.status === 'Published');
  return (
    <>
      <section
        className="te-page-banner position-relative d-flex align-items-end text-white"
        style={{ backgroundImage: 'url(/images/kochi.jpg)' }}
      >
        <Container className="position-relative z-2">
          <Row>
            <Col lg={8}>
              <span className="te-eyebrow text-te-aqua">Regional Specialists</span>
              <h1 className="display-5 fw-bold text-white mb-3">Trusted Kerala Travel Agencies</h1>
              <p className="lead text-light text-opacity-90 mb-0">
                Every agency on TravelEase is a Kerala-based specialist—vetted for hospitality,
                regional depth, and transparent package curation..
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="te-section bg-te-pearl">
        <Container>
          <Row className="g-4">
            {approvedAgencies.map((agency) => {
              const agencyPkgCount = publishedPackages.filter(
                (pkg) => pkg.agencyId === agency.id
              ).length;
              return (
              <Col key={agency.id} lg={6}>
                <Card className="border rounded-4 p-4 shadow-sm h-100 te-hover-lift">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <img
                      src={agency.image}
                      alt={agency.name}
                      className="rounded-3 object-fit-cover flex-shrink-0 border border-2"
                      style={{ width: '62px', height: '62px', borderColor: '#D9AD69' }}
                    />
                    <div className="flex-grow-1 d-flex justify-content-between align-items-start flex-wrap gap-2">
                      <div>
                        <h2 className="h4 mb-1">{agency.name}</h2>
                        <span className="small text-muted d-inline-flex align-items-center gap-1">
                          <FaMapMarkerAlt className="text-te-teal" size={11} />
                          {agency.location} · Est. {agency.established}
                        </span>
                      </div>
                      <Badge pill bg="info" className="bg-opacity-25 text-dark px-3 py-2">
                        {agency.badge}
                      </Badge>
                    </div>
                  </div>

                  <p className="small fw-semibold text-te-teal mb-2">
                    <FaCheckCircle className="me-1" size={12} />
                    {agency.specialty}
                  </p>
                  <p className="small text-muted mb-4 flex-grow-1">{agency.description}</p>

                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-3 border-top">
                    <div className="small text-muted">
                      <span className="fw-semibold text-dark me-3">
                        <FaStar className="text-te-gold me-1" />
                        {agency.rating} ({agency.reviewCount} reviews)
                      </span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <FaPhoneAlt size={11} /> {agency.phone}
                      </span>
                    </div>
                    <Link
                      to={`/packages?agency=${encodeURIComponent(agency.id)}`}
                      className="btn btn-primary rounded-pill btn-sm px-4"
                    >
                      View {agencyPkgCount} {agencyPkgCount === 1 ? 'Package' : 'Packages'}
                    </Link>
                  </div>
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
