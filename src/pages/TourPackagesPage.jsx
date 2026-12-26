import { useEffect, useMemo, useState } from 'react';
import { Card, Col, Container, Form, InputGroup, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { FaRedo, FaSearch } from 'react-icons/fa';
import PackageCard from '../components/PackageCard';

export default function TourPackagesPage() {
  const [searchParams] = useSearchParams();
  const { destinations, agencies, packages } = useSelector((state) => state.catalog);

  const [query, setQuery] = useState('');
  const [destFilter, setDestFilter] = useState(searchParams.get('destination') || 'All');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || 'All');
  const [durationFilter, setDurationFilter] = useState(searchParams.get('duration') || 'All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [agencyFilter, setAgencyFilter] = useState(searchParams.get('agency') || 'All');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const dest = searchParams.get('destination');
    const type = searchParams.get('type');
    const dur = searchParams.get('duration');
    const ag = searchParams.get('agency');
    if (dest) setDestFilter(dest);
    if (type) setTypeFilter(type);
    if (dur) setDurationFilter(dur);
    if (ag) setAgencyFilter(ag);
  }, [searchParams]);

  const resetFilters = () => {
    setQuery('');
    setDestFilter('All');
    setTypeFilter('All');
    setDurationFilter('All');
    setPriceFilter('All');
    setAgencyFilter('All');
    setSortBy('featured');
  };

  const approvedAgencies = agencies.filter(
    (a) => !a.status || a.status === 'Active' || a.status === 'Approved'
  );

  const filteredPackages = useMemo(() => {
    let list = packages.filter((p) => !p.status || p.status === 'Published');

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.destination.toLowerCase().includes(q) ||
          p.agencyName.toLowerCase().includes(q) ||
          p.travelType.toLowerCase().includes(q)
      );
    }

    if (destFilter !== 'All') list = list.filter((p) => p.destination === destFilter);
    if (typeFilter !== 'All') list = list.filter((p) => p.travelType === typeFilter);
    if (agencyFilter !== 'All') list = list.filter((p) => p.agencyId === agencyFilter);

    if (durationFilter === 'short') list = list.filter((p) => p.days <= 3);
    if (durationFilter === 'medium') list = list.filter((p) => p.days >= 4 && p.days <= 5);
    if (durationFilter === 'long') list = list.filter((p) => p.days >= 6);

    if (priceFilter === 'under25') list = list.filter((p) => p.price < 25000);
    if (priceFilter === '25to35') list = list.filter((p) => p.price >= 25000 && p.price <= 35000);
    if (priceFilter === 'above35') list = list.filter((p) => p.price > 35000);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'duration') list.sort((a, b) => a.days - b.days);

    return list;
  }, [packages, query, destFilter, typeFilter, durationFilter, priceFilter, agencyFilter, sortBy]);

  return (
    <>
      <section
        className="te-page-banner position-relative d-flex align-items-end text-white"
        style={{ backgroundImage: 'url(/images/alleppey.jpg)' }}
      >
        <Container className="position-relative z-2">
          <Row>
            <Col lg={9}>
              <span className="te-eyebrow text-te-aqua">Curated Tour Marketplace</span>
              <h1 className="display-5 fw-bold text-white mb-3">Explore Kerala Tour Packages</h1>
              <p className="lead text-light text-opacity-90 mb-0">
                Browse thoughtfully crafted journeys from multiple boutique agencies across
                Munnar, Alleppey, Wayanad, Thekkady, Kochi, Varkala, Kovalam, and Kumarakom.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5 bg-te-pearl">
        <Container>
          <Card className="rounded-4 p-4 border shadow-sm mb-5">
            <Row className="g-3 align-items-end">
              <Col lg={4} md={6}>
                <Form.Label className="small fw-semibold text-muted">Search Packages</Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-white border-end-0 text-muted">
                    <FaSearch size={13} />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    className="border-start-0"
                    placeholder="Search destination, agency, or keyword..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </InputGroup>
              </Col>

              <Col lg={2} md={3} sm={6}>
                <Form.Label className="small fw-semibold text-muted">Destination</Form.Label>
                <Form.Select value={destFilter} onChange={(e) => setDestFilter(e.target.value)}>
                  <option value="All">All Destinations</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col lg={2} md={3} sm={6}>
                <Form.Label className="small fw-semibold text-muted">Price Range</Form.Label>
                <Form.Select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                  <option value="All">Any Price</option>
                  <option value="under25">Under ₹25,000</option>
                  <option value="25to35">₹25,000 – ₹35,000</option>
                  <option value="above35">Above ₹35,000</option>
                </Form.Select>
              </Col>

              <Col lg={2} md={4} sm={6}>
                <Form.Label className="small fw-semibold text-muted">Duration</Form.Label>
                <Form.Select value={durationFilter} onChange={(e) => setDurationFilter(e.target.value)}>
                  <option value="All">Any Duration</option>
                  <option value="short">2 – 3 Days</option>
                  <option value="medium">4 – 5 Days</option>
                  <option value="long">6+ Days</option>
                </Form.Select>
              </Col>

              <Col lg={2} md={4} sm={6}>
                <Form.Label className="small fw-semibold text-muted">Travel Type</Form.Label>
                <Form.Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                  <option value="All">All Styles</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Honeymoon">Honeymoon</option>
                  <option value="Family">Family</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Wellness">Wellness</option>
                  <option value="Cultural">Cultural</option>
                </Form.Select>
              </Col>
            </Row>

            <Row className="g-3 align-items-center mt-2 pt-3 border-top">
              <Col md={4}>
                <div className="d-flex align-items-center gap-2">
                  <span className="small text-muted text-nowrap">Agency:</span>
                  <Form.Select size="sm" value={agencyFilter} onChange={(e) => setAgencyFilter(e.target.value)}>
                    <option value="All">All Partner Agencies</option>
                    {approvedAgencies.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </Form.Select>
                </div>
              </Col>

              <Col md={4}>
                <div className="d-flex align-items-center gap-2">
                  <span className="small text-muted text-nowrap">Sort by:</span>
                  <Form.Select size="sm" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="featured">Recommended Curations</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Guest Rating</option>
                    <option value="duration">Shortest Duration First</option>
                  </Form.Select>
                </div>
              </Col>

              <Col md={4} className="d-flex justify-content-md-end align-items-center gap-3">
                <span className="small text-muted">
                  Showing <strong>{filteredPackages.length}</strong> of {packages.length} packages
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-link btn-sm text-decoration-none p-0 text-te-teal d-inline-flex align-items-center gap-1"
                >
                  <FaRedo size={11} /> Reset
                </button>
              </Col>
            </Row>
          </Card>

          {filteredPackages.length === 0 ? (
            <Card className="rounded-4 p-5 text-center border">
              <h3 className="h4 mb-2">No packages match your current filters</h3>
              <p className="text-muted small mb-4">
                Try broadening your destination, price range, or duration to discover more Kerala tours.
              </p>
              <div>
                <button type="button" onClick={resetFilters} className="btn btn-primary rounded-pill px-4">
                  Show All Packages
                </button>
              </div>
            </Card>
          ) : (
            <Row className="g-4 pb-5">
              {filteredPackages.map((pkg) => (
                <Col key={pkg.id} lg={4} md={6}>
                  <PackageCard pkg={pkg} />
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </>
  );
}
