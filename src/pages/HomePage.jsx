import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Badge, Card, Carousel, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaArrowRight,
  FaBalanceScale,
  FaBuilding,
  FaCompass,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaRoute,
  FaSearch,
  FaStar,
  FaVolumeMute,
  FaVolumeUp,
} from 'react-icons/fa';
import { whyTravelEase } from '../data/keralaData';
import PackageCard from '../components/PackageCard';

const HERO_FALLBACK_SCENES = [
  '/images/hero-kerala.jpg',
  '/images/munnar.jpg',
  '/images/waterfall.jpg',
  '/images/varkala.jpg',
];

const WHY_ICONS = {
  'multi-agency': <FaBuilding />,
  'easy-compare': <FaBalanceScale />,
  discovery: <FaMapMarkedAlt />,
  planning: <FaRoute />,
};

export default function HomePage() {
  const navigate = useNavigate();
  const { agencies, destinations, experiences, packages, testimonials } = useSelector(
    (state) => state.catalog
  );
  const videoRef = useRef(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [needsUserUnmute, setNeedsUserUnmute] = useState(false);
  const [searchDest, setSearchDest] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchDuration, setSearchDuration] = useState('');

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError) return;

    let cancelled = false;

    const startPlayback = async () => {
      try {
        video.muted = false;
        video.volume = 0.85;
        await video.play();
        if (!cancelled) {
          setIsMuted(false);
          setNeedsUserUnmute(false);
        }
      } catch {
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsMuted(true);
            setNeedsUserUnmute(true);
          }
        } catch {
          // Ignore if browser pauses background media
        }
      }
    };

    startPlayback();

    const unmuteOnFirstInteraction = () => {
      const el = videoRef.current;
      if (!el) return;
      el.muted = false;
      el.volume = 0.85;
      el.play().catch(() => {});
      setIsMuted(false);
      setNeedsUserUnmute(false);
    };

    window.addEventListener('pointerdown', unmuteOnFirstInteraction, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', unmuteOnFirstInteraction);
    };
  }, [videoError]);

  useEffect(() => {
    if (!videoError) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_FALLBACK_SCENES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [videoError]);

  const toggleVideoAudio = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 0.85;
      video.play().catch(() => {});
    }
    setIsMuted(nextMuted);
    setNeedsUserUnmute(false);
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchDest) params.set('destination', searchDest);
    if (searchType) params.set('type', searchType);
    if (searchDuration) params.set('duration', searchDuration);
    navigate(`/packages${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const approvedAgencies = agencies.filter(
    (a) => !a.status || a.status === 'Active' || a.status === 'Approved'
  );
  const publishedPackages = packages.filter((p) => !p.status || p.status === 'Published');
  const featuredPackages = publishedPackages.slice(0, 6);

  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="te-hero position-relative d-flex align-items-center overflow-hidden">
        <div className="position-absolute top-0 start-0 w-100 h-100 z-0">
          {!videoError ? (
            <video
              ref={videoRef}
              className="te-hero-video"
              src="/videos/kerala-hero.mp4"
              poster="/images/hero-kerala.jpg"
              autoPlay
              loop
              playsInline
              preload="auto"
              onError={() => setVideoError(true)}
            />
          ) : (
            HERO_FALLBACK_SCENES.map((image, idx) => (
              <div
                key={image}
                className={`te-hero-slide ${idx === sceneIdx ? 'active' : ''}`}
                style={{ backgroundImage: `url(${image})` }}
                aria-hidden={idx !== sceneIdx}
              />
            ))
          )}
        </div>

        <div className="te-hero-overlay" />

        <Container className="position-relative z-3">
          <Row className="align-items-center">
            <Col lg={10} xl={9} className="te-fade-up">
              {!videoError && (
                <div className="mb-3">
                  <button
                    type="button"
                    onClick={toggleVideoAudio}
                    className={`btn btn-sm rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2 border ${
                      isMuted
                        ? 'btn-te-gold border-0'
                        : 'bg-te-navy bg-opacity-75 text-white border-white border-opacity-25'
                    }`}
                    aria-label={isMuted ? 'Enable video audio' : 'Mute video audio'}
                  >
                    {isMuted ? (
                      <FaVolumeMute size={13} />
                    ) : (
                      <FaVolumeUp size={13} className="text-te-aqua" />
                    )}
                    <span>
                      {isMuted
                        ? needsUserUnmute
                          ? 'Tap for Audio'
                          : 'Audio Muted · Unmute'
                        : 'Audio On'}
                    </span>
                  </button>
                </div>
              )}

              <h1 className="display-3 fw-bold text-white lh-1 mb-3">
                Discover the Beauty <br className="d-none d-md-inline" />
                of Kerala
              </h1>
              <p className="fs-5 fw-light text-light text-opacity-90 mb-4" style={{ maxWidth: '640px' }}>
                Your journey through God’s Own Country begins here. Explore curated highland
                tea estates, tranquil backwater voyages, waterfalls, and sunlit Arabian cliffs.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a
                  href="#popular-destinations"
                  className="btn btn-te-gold rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2"
                >
                  <FaCompass />
                  <span>Explore Kerala</span>
                </a>
                <Link
                  to="/destinations"
                  className="btn btn-outline-light rounded-pill px-4 py-3 d-inline-flex align-items-center gap-2"
                >
                  <span>Discover Destinations</span>
                  <FaArrowRight size={13} />
                </Link>
              </div>
            </Col>
          </Row>

          {/* Floating Destination Search Bar */}
          <Form
            onSubmit={handleHeroSearch}
            className="bg-white rounded-4 p-3 p-md-4 shadow-lg mt-5"
          >
            <Row className="g-3 align-items-center">
              <Col lg={4} md={6} className="border-end-lg">
                <Form.Label
                  htmlFor="hero-dest"
                  className="small fw-semibold text-uppercase text-te-teal mb-1"
                  style={{ fontSize: '0.7rem', letterSpacing: '0.12em' }}
                >
                  Destination in Kerala
                </Form.Label>
                <Form.Select
                  id="hero-dest"
                  className="border-0 shadow-none px-0 fw-medium"
                  value={searchDest}
                  onChange={(e) => setSearchDest(e.target.value)}
                >
                  <option value="">All Kerala Destinations</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} — {d.region}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col lg={3} md={6} className="border-end-lg">
                <Form.Label
                  htmlFor="hero-type"
                  className="small fw-semibold text-uppercase text-te-teal mb-1"
                  style={{ fontSize: '0.7rem', letterSpacing: '0.12em' }}
                >
                  Travel Style
                </Form.Label>
                <Form.Select
                  id="hero-type"
                  className="border-0 shadow-none px-0 fw-medium"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                >
                  <option value="">Any Experience</option>
                  <option value="Luxury">Luxury & Heritage</option>
                  <option value="Honeymoon">Honeymoon Escapes</option>
                  <option value="Family">Family Holidays</option>
                  <option value="Adventure">Adventure & Trekking</option>
                  <option value="Wellness">Ayurveda & Wellness</option>
                  <option value="Cultural">Cultural & Spice Trails</option>
                </Form.Select>
              </Col>

              <Col lg={3} md={6}>
                <Form.Label
                  htmlFor="hero-duration"
                  className="small fw-semibold text-uppercase text-te-teal mb-1"
                  style={{ fontSize: '0.7rem', letterSpacing: '0.12em' }}
                >
                  Preferred Duration
                </Form.Label>
                <Form.Select
                  id="hero-duration"
                  className="border-0 shadow-none px-0 fw-medium"
                  value={searchDuration}
                  onChange={(e) => setSearchDuration(e.target.value)}
                >
                  <option value="">Any Duration</option>
                  <option value="short">2 – 3 Days</option>
                  <option value="medium">4 – 5 Days</option>
                  <option value="long">6+ Days Grand Tour</option>
                </Form.Select>
              </Col>

              <Col lg={2} md={6} className="d-grid">
                <button
                  type="submit"
                  className="btn btn-primary rounded-pill py-3 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <FaSearch size={13} />
                  <span>Search</span>
                </button>
              </Col>
            </Row>
          </Form>
        </Container>
      </section>

      {/* 2. POPULAR DESTINATIONS */}
      <section id="popular-destinations" className="te-section bg-te-pearl">
        <Container>
          <Row className="align-items-end mb-5 gy-3">
            <Col lg={7}>
              <span className="te-eyebrow">Curated Geography</span>
              <h2 className="display-6 fw-semibold mb-0">Iconic Destinations Across Kerala</h2>
            </Col>
            <Col lg={5} className="text-lg-end">
              <p className="text-muted ms-lg-auto mb-3" style={{ maxWidth: '420px' }}>
                From cloud-draped tea peaks to tranquil palm lagoons and sunlit cliffs.
              </p>
              <Link to="/destinations" className="btn btn-outline-primary rounded-pill btn-sm px-4">
                View All {destinations.length} Destinations <FaArrowRight size={11} />
              </Link>
            </Col>
          </Row>

          <Row className="g-4">
            {destinations.map((dest, idx) => (
              <Col
                key={dest.id}
                xl={idx === 0 || idx === 2 ? 6 : 3}
                lg={idx === 0 || idx === 2 ? 6 : 4}
                md={6}
              >
                <Link
                  to={`/packages?destination=${encodeURIComponent(dest.name)}`}
                  className="d-block"
                >
                  <div
                    className="position-relative rounded-4 overflow-hidden shadow-sm te-hover-lift te-media-zoom bg-te-navy"
                    style={{ height: idx === 0 || idx === 2 ? '410px' : '360px' }}
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      loading="lazy"
                      className="w-100 h-100 object-fit-cover"
                    />
                    <div className="position-absolute top-0 start-0 w-100 h-100 te-scrim-bottom d-flex flex-column justify-content-end p-4 text-white">
                      <span
                        className="text-uppercase text-te-aqua fw-semibold mb-1"
                        style={{ fontSize: '0.7rem', letterSpacing: '0.16em' }}
                      >
                        {dest.region}
                      </span>
                      <h3 className="h3 text-white mb-1">{dest.name}</h3>
                      <p className="small text-light text-opacity-85 mb-0">{dest.shortDescription}</p>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3. EXPLORE EXPERIENCES */}
      <section className="te-section bg-white">
        <Container>
          <Row className="justify-content-center text-center mb-5">
            <Col lg={7}>
              <span className="te-eyebrow">Ways to Travel</span>
              <h2 className="display-6 fw-semibold mb-3">Explore Signature Experiences</h2>
              <p className="text-muted mx-auto" style={{ maxWidth: '580px' }}>
                Every landscape in Kerala offers a distinct rhythm—choose the mood that calls to you.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {experiences.map((exp) => {
              const expCount = publishedPackages.filter(
                (pkg) => pkg.travelType === exp.filterType
              ).length;
              return (
              <Col key={exp.id} lg={4} md={6}>
                <Link
                  to={`/packages?type=${encodeURIComponent(exp.filterType)}`}
                  className="d-block"
                >
                  <div
                    className="position-relative rounded-4 overflow-hidden shadow-sm te-hover-lift te-media-zoom"
                    style={{ height: '310px' }}
                  >
                    <img
                      src={exp.image}
                      alt={exp.title}
                      loading="lazy"
                      className="w-100 h-100 object-fit-cover"
                    />
                    <div className="position-absolute top-0 start-0 w-100 h-100 te-scrim-bottom p-4 d-flex flex-column justify-content-end text-white">
                      <span
                        className="text-uppercase fw-semibold text-te-gold mb-1"
                        style={{ letterSpacing: '0.14em', fontSize: '0.7rem' }}
                      >
                        {expCount} {expCount === 1 ? 'Curated Journey' : 'Curated Journeys'}
                      </span>
                      <h3 className="h4 text-white mb-1">{exp.title}</h3>
                      <p className="small text-light text-opacity-75 mb-2">{exp.subtitle}</p>
                      <p className="small text-light text-opacity-85 mb-0">{exp.description}</p>
                    </div>
                  </div>
                </Link>
              </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* 4. FEATURED TOUR PACKAGES */}
      <section className="te-section bg-te-pearl">
        <Container>
          <Row className="align-items-end mb-5 gy-3">
            <Col lg={7}>
              <span className="te-eyebrow">Curated Collections</span>
              <h2 className="display-6 fw-semibold mb-2">Featured Tour Packages</h2>
              <p className="text-muted mb-0" style={{ maxWidth: '580px' }}>
                Handpicked itineraries crafted by trusted Kerala specialist agencies across iconic destinations.
              </p>
            </Col>
            <Col lg={5} className="text-lg-end">
              <Link to="/packages" className="btn btn-primary rounded-pill px-4 py-2">
                All Packages <FaArrowRight size={12} />
              </Link>
            </Col>
          </Row>

          <Row className="g-4">
            {featuredPackages.map((pkg) => (
              <Col key={pkg.id} lg={4} md={6}>
                <PackageCard pkg={pkg} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 5. TRAVEL AGENCIES SECTION */}
      <section className="te-section bg-white">
        <Container>
          <Row className="align-items-end mb-5 gy-3">
            <Col lg={7}>
              <span className="te-eyebrow">Verified Regional Experts</span>
              <h2 className="display-6 fw-semibold mb-0">Curated Kerala Travel Agencies</h2>
            </Col>
            <Col lg={5} className="text-lg-end">
              <Link to="/agencies" className="btn btn-outline-primary rounded-pill px-4">
                Explore All Partner Agencies <FaArrowRight size={12} />
              </Link>
            </Col>
          </Row>

          <Row className="g-4">
            {approvedAgencies.slice(0, 4).map((agency) => {
              const agencyPkgCount = publishedPackages.filter(
                (pkg) => pkg.agencyId === agency.id
              ).length;
              return (
              <Col key={agency.id} lg={6}>
                <Card className="border rounded-4 shadow-sm p-4 h-100 te-hover-lift">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <img
                      src={agency.image}
                      alt={agency.name}
                      loading="lazy"
                      className="rounded-3 object-fit-cover flex-shrink-0 border border-2"
                      style={{ width: '62px', height: '62px', borderColor: '#D9AD69' }}
                    />
                    <div className="flex-grow-1 d-flex flex-wrap justify-content-between align-items-start gap-2">
                      <div>
                        <h3 className="h5 mb-1">{agency.name}</h3>
                        <span className="small text-muted d-inline-flex align-items-center gap-1">
                          <FaMapMarkerAlt className="text-te-teal" size={11} />
                          {agency.location}
                        </span>
                      </div>
                      <Badge pill bg="info" className="bg-opacity-10 text-dark px-3 py-2">
                        {agency.badge}
                      </Badge>
                    </div>
                  </div>

                  <p className="small text-muted mb-4 flex-grow-1">{agency.description}</p>

                  <div className="d-flex align-items-center justify-content-between pt-3 border-top">
                    <div className="small">
                      <span className="fw-semibold text-dark me-3">
                        <FaStar className="text-te-gold me-1" />
                        {agency.rating} ({agency.reviewCount})
                      </span>
                      <span className="text-muted">
                        {agencyPkgCount} {agencyPkgCount === 1 ? 'Curated Tour' : 'Curated Tours'}
                      </span>
                    </div>
                    <Link
                      to={`/packages?agency=${encodeURIComponent(agency.id)}`}
                      className="btn btn-primary rounded-pill btn-sm px-4"
                    >
                      View Packages
                    </Link>
                  </div>
                </Card>
              </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* 6. WHY TRAVELEASE */}
      <section className="te-section bg-te-pearl">
        <Container>
          <Row className="justify-content-center text-center mb-5">
            <Col lg={7}>
              <span className="te-eyebrow">The TravelEase Distinction</span>
              <h2 className="display-6 fw-semibold mb-3">Designed for Effortless Luxury Discovery</h2>
              <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
                One refined platform bringing together Kerala’s premier local tour curators so you can explore and plan with clarity.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {whyTravelEase.map((item) => (
              <Col key={item.id} lg={3} md={6}>
                <Card className="border rounded-4 shadow-sm p-4 h-100 te-hover-lift">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 text-te-teal mb-3 fs-4"
                    style={{
                      width: '54px',
                      height: '54px',
                      backgroundColor: 'rgba(85, 198, 206, 0.16)',
                    }}
                  >
                    {WHY_ICONS[item.id]}
                  </div>
                  <h3 className="h5 mb-2">{item.title}</h3>
                  <p className="small text-muted mb-0">{item.description}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 7. TESTIMONIALS CAROUSEL */}
      <section className="te-section bg-te-navy text-white">
        <Container>
          <Row className="justify-content-center text-center mb-5">
            <Col lg={7}>
              <span className="te-eyebrow text-te-aqua">Traveller Reflections</span>
              <h2 className="display-6 fw-semibold text-white">Stories From God’s Own Country</h2>
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col lg={9}>
              <Carousel indicators={true} controls={true} interval={6000}>
                {testimonials.map((t) => (
                  <Carousel.Item key={t.id}>
                    <div
                      className="rounded-4 p-4 p-md-5 text-center mx-md-4 mb-5 border border-light border-opacity-15"
                      style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)' }}
                    >
                      <div className="font-serif display-4 text-te-gold lh-1 mb-2">“</div>
                      <p className="fs-5 fw-light text-light mb-4" style={{ lineHeight: 1.75 }}>
                        {t.quote}
                      </p>
                      <div className="d-flex justify-content-center gap-1 mb-3">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <FaStar key={i} className="text-te-gold" />
                        ))}
                      </div>
                      <h4 className="h5 text-white mb-1">{t.name}</h4>
                      <p className="small text-te-aqua mb-0">
                        {t.location} · {t.trip}
                      </p>
                    </div>
                  </Carousel.Item>
                ))}
              </Carousel>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
