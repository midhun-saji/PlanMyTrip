import { useEffect, useState } from 'react';
import { Alert, Badge, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaBuilding,
  FaCalendarAlt,
  FaCheck,
  FaClock,
  FaMapMarkerAlt,
  FaStar,
  FaTimes,
  FaUsers,
} from 'react-icons/fa';
import { createBooking } from '../store/slices/bookingSlice';

export default function PackageDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { packages, agencies } = useSelector((state) => state.catalog);
  const { user } = useSelector((state) => state.auth);
  const { creating, error: bookingError } = useSelector((state) => state.bookings);
  const allFeedback = useSelector((state) => state.feedback.items);

  const pkg = packages.find((p) => p.id === id) || packages[0];
  const agency = agencies.find((a) => a.id === pkg.agencyId) || agencies[0];

  const [activeImage, setActiveImage] = useState(pkg.gallery?.[0] || pkg.image);

  useEffect(() => {
    setActiveImage(pkg.gallery?.[0] || pkg.image);
  }, [pkg.id, pkg.image, pkg.gallery]);
  const [guests, setGuests] = useState(2);
  const [travelDate, setTravelDate] = useState('2027-01-18');
  const [authWarning, setAuthWarning] = useState(false);

  const estimatedTotal = pkg.price * guests;

  const packageFeedback = [
    ...(pkg.reviews || []),
    ...allFeedback
      .filter((f) => f.packageId === pkg.id && f.status !== 'Pending Review')
      .map((f) => ({
        author: f.customerName,
        location: 'Verified Guest',
        rating: f.rating,
        date: f.date,
        comment: f.comment,
      })),
  ];

  const handleBookNow = async () => {
    setAuthWarning(false);

    if (!user || user.role !== 'customer') {
      setAuthWarning(true);
      return;
    }

    const result = await dispatch(
      createBooking({
        customerId: user.id,
        customerName: user.name,
        customerEmail: user.email,
        packageId: pkg.id,
        packageTitle: pkg.title,
        destination: pkg.destination,
        agencyId: pkg.agencyId,
        agencyName: pkg.agencyName,
        travelDates: travelDate,
        guests: `${guests} ${guests === 1 ? 'Adult' : 'Adults'}`,
        amount: estimatedTotal,
        image: pkg.image,
      })
    );

    if (createBooking.fulfilled.match(result)) {
      navigate('/dashboard/customer/bookings', {
        state: {
          notice: `Booking submitted! Reference ${result.payload.id} for "${pkg.title}" is pending agency confirmation.`,
        },
      });
    }
  };

  return (
    <section className="te-section bg-te-pearl" style={{ paddingTop: '7.5rem' }}>
      <Container>
        <div className="mb-4">
          <Link
            to="/packages"
            className="small fw-medium text-te-teal d-inline-flex align-items-center gap-2"
          >
            <FaArrowLeft size={11} /> Back to All Packages
          </Link>
        </div>

        <Row className="mb-4 gy-3 align-items-end">
          <Col lg={9}>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
              <Badge pill bg="primary" className="px-3 py-2">
                <FaMapMarkerAlt className="me-1" size={11} />
                {pkg.destination}, Kerala
              </Badge>
              <Badge pill bg="info" className="bg-opacity-25 text-dark px-3 py-2">
                {pkg.travelType}
              </Badge>
            </div>
            <h1 className="display-6 fw-semibold mb-2">{pkg.title}</h1>
            <div className="d-flex flex-wrap align-items-center gap-4 small text-muted">
              <span className="d-inline-flex align-items-center gap-2 fw-medium text-dark">
                <FaBuilding className="text-te-teal" />
                Curated by {pkg.agencyName}
              </span>
              <span className="d-inline-flex align-items-center gap-1">
                <FaClock className="text-te-teal" />
                {pkg.duration}
              </span>
              <span className="d-inline-flex align-items-center gap-1 fw-semibold text-dark">
                <FaStar className="text-te-gold" />
                {pkg.rating} ({pkg.reviewCount} verified reviews)
              </span>
            </div>
          </Col>
        </Row>

        <Row className="g-3 mb-5">
          {(() => {
            const galleryItems = (pkg.gallery?.length ? pkg.gallery : [pkg.image]).filter(Boolean);
            return (
              <>
                <Col lg={galleryItems.length > 1 ? 9 : 12}>
                  <div className="rounded-4 overflow-hidden shadow-sm bg-dark" style={{ height: '440px' }}>
                    <img src={activeImage} alt={pkg.title} className="w-100 h-100 object-fit-cover" />
                  </div>
                </Col>
                {galleryItems.length > 1 && (
                  <Col lg={3}>
                    <div className="d-flex flex-row flex-lg-column gap-3 h-100">
                      {galleryItems.map((img, i) => (
                        <button
                          key={`${img}-${i}`}
                          type="button"
                          onClick={() => setActiveImage(img)}
                          className="p-0 border-0 rounded-3 overflow-hidden flex-fill"
                          style={{
                            minHeight: '90px',
                            outline:
                              activeImage === img ? '3px solid #D9AD69' : '1px solid rgba(7,59,92,0.12)',
                          }}
                        >
                          <img
                            src={img}
                            alt={`${pkg.title} gallery ${i + 1}`}
                            className="w-100 h-100 object-fit-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </Col>
                )}
              </>
            );
          })()}
        </Row>

        <Row className="g-5">
          <Col lg={8}>
            <Card className="rounded-4 p-4 p-md-5 border shadow-sm mb-4">
              <span className="te-eyebrow">Journey Overview</span>
              <h2 className="h3 mb-3">About This Package</h2>
              <p className="text-muted mb-4 lh-lg">{pkg.summary}</p>

              <Row className="g-3 pt-3 border-top">
                <Col sm={6} md={3}>
                  <small className="text-muted d-block">Accommodation</small>
                  <strong className="small">{pkg.hotelCategory}</strong>
                </Col>
                <Col sm={6} md={3}>
                  <small className="text-muted d-block">Meals</small>
                  <strong className="small">{pkg.mealsIncluded}</strong>
                </Col>
                <Col sm={6} md={3}>
                  <small className="text-muted d-block">Transport</small>
                  <strong className="small">{pkg.transport}</strong>
                </Col>
                <Col sm={6} md={3}>
                  <small className="text-muted d-block">Group Style</small>
                  <strong className="small">{pkg.groupSize}</strong>
                </Col>
              </Row>
            </Card>

            <Card className="rounded-4 p-4 border shadow-sm mb-4">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={agency.image}
                    alt={agency.name}
                    className="rounded-3 object-fit-cover border border-2"
                    style={{ width: '62px', height: '62px', borderColor: '#D9AD69' }}
                  />
                  <div>
                    <span
                      className="text-uppercase fw-semibold text-te-teal d-block"
                      style={{ fontSize: '0.7rem', letterSpacing: '0.12em' }}
                    >
                      Operated by Verified Partner
                    </span>
                    <h3 className="h5 mb-0">{agency.name}</h3>
                    <small className="text-muted">
                      {agency.location} · Est. {agency.established} · {agency.rating} ★
                    </small>
                  </div>
                </div>
                <Link
                  to={`/packages?agency=${encodeURIComponent(agency.id)}`}
                  className="btn btn-outline-primary rounded-pill btn-sm px-3"
                >
                  More by Agency
                </Link>
              </div>
            </Card>

            <Card className="rounded-4 p-4 p-md-5 border shadow-sm mb-4">
              <span className="te-eyebrow">Day by Day</span>
              <h2 className="h3 mb-4">Detailed Itinerary</h2>
              <div>
                {(pkg.itinerary || []).map((step) => (
                  <div key={step.day} className="te-itinerary-item">
                    <span className="te-itinerary-dot">{step.day}</span>
                    <h4 className="h5 mb-1">
                      Day {step.day}: {step.title}
                    </h4>
                    <p className="small text-muted mb-2">{step.description}</p>
                    <div className="d-flex flex-wrap gap-2 small">
                      <Badge pill bg="light" text="dark" className="border fw-normal px-3 py-2">
                        Stay: {step.stay}
                      </Badge>
                      <Badge pill bg="light" text="dark" className="border fw-normal px-3 py-2">
                        Meals: {step.meals}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Row className="g-4 mb-4">
              <Col md={6}>
                <Card className="rounded-4 p-4 border shadow-sm h-100">
                  <h3 className="h5 mb-3">What’s Included</h3>
                  <ul className="list-unstyled mb-0 small">
                    {(pkg.included || []).map((item) => (
                      <li key={item} className="d-flex align-items-start gap-2 mb-2">
                        <FaCheck className="mt-1 flex-shrink-0 text-success" size={12} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Col>
              <Col md={6}>
                <Card className="rounded-4 p-4 border shadow-sm h-100">
                  <h3 className="h5 mb-3">What’s Excluded</h3>
                  <ul className="list-unstyled mb-0 small text-muted">
                    {(pkg.excluded || []).map((item) => (
                      <li key={item} className="d-flex align-items-start gap-2 mb-2">
                        <FaTimes className="mt-1 flex-shrink-0 text-danger" size={12} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Col>
            </Row>

            <Card className="rounded-4 p-4 p-md-5 border shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <span className="te-eyebrow">Guest Impressions</span>
                  <h2 className="h3 mb-0">Customer Reviews</h2>
                </div>
                <span className="fs-5 fw-bold" style={{ color: '#073B5C' }}>
                  <FaStar className="me-1 text-te-gold" />
                  {pkg.rating} / 5
                </span>
              </div>

              <div className="d-flex flex-column gap-3">
                {packageFeedback.map((rev, idx) => (
                  <div key={idx} className="p-3 rounded-3 bg-te-pearl">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <strong className="d-block small">{rev.author}</strong>
                        <small className="text-muted">
                          {rev.location} · {rev.date}
                        </small>
                      </div>
                      <div className="d-flex gap-1">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <FaStar key={i} size={12} className="text-te-gold" />
                        ))}
                      </div>
                    </div>
                    <p className="small text-muted mb-0">“{rev.comment}”</p>
                  </div>
                ))}
              </div>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="rounded-4 border shadow p-4 sticky-top" style={{ top: '98px' }}>
              <div className="d-flex justify-content-between align-items-baseline pb-3 mb-3 border-bottom">
                <div>
                  <span className="small text-muted d-block">Package Tariff</span>
                  <span className="font-serif fs-2 fw-bold" style={{ color: '#073B5C' }}>
                    ₹{pkg.price.toLocaleString('en-IN')}
                  </span>
                  <span className="small text-muted"> / guest</span>
                </div>
                <Badge pill bg="info" className="bg-opacity-25 text-dark px-3 py-2">
                  {pkg.duration}
                </Badge>
              </div>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label className="small fw-semibold text-muted d-flex align-items-center gap-2">
                    <FaCalendarAlt className="text-te-teal" /> Preferred Departure Date
                  </Form.Label>
                  <Form.Control
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-semibold text-muted d-flex align-items-center gap-2">
                    <FaUsers className="text-te-teal" /> Number of Travellers
                  </Form.Label>
                  <Form.Select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Adult' : 'Adults'}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="p-3 rounded-3 mb-4 bg-te-pearl">
                  <div className="d-flex justify-content-between small mb-2">
                    <span className="text-muted">
                      ₹{pkg.price.toLocaleString('en-IN')} × {guests}{' '}
                      {guests === 1 ? 'guest' : 'guests'}
                    </span>
                    <span className="fw-medium">₹{estimatedTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="d-flex justify-content-between small mb-2">
                    <span className="text-muted">Private Chauffeur & Concierge</span>
                    <span className="text-success fw-medium">Included</span>
                  </div>
                  <div className="d-flex justify-content-between pt-2 border-top fw-bold">
                    <span>Estimated Total</span>
                    <span style={{ color: '#073B5C' }}>
                      ₹{estimatedTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {authWarning && (
                  <Alert variant="warning" className="small py-2 px-3 rounded-3 mb-3">
                    Please <Link to="/login" className="fw-semibold">sign in as a Customer</Link> to book this package.
                  </Alert>
                )}

                {bookingError && (
                  <Alert variant="danger" className="small py-2 px-3 rounded-3 mb-3">
                    {bookingError}
                  </Alert>
                )}

                <button
                  type="button"
                  disabled={creating}
                  onClick={handleBookNow}
                  className="btn btn-te-gold rounded-pill w-100 py-3"
                >
                  {creating ? 'Confirming Booking...' : 'Book Now'}
                </button>
              </Form>

              <p className="small text-muted text-center mt-3 mb-0">
                Curated by <strong>{pkg.agencyName}</strong> · Transparent pricing
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
