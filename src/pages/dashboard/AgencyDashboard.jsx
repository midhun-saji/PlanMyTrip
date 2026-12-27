import { useEffect, useState } from 'react';
import { Alert, Card, Col, Form, Row, Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  FaBoxOpen,
  FaCalendarCheck,
  FaCommentDots,
  FaEdit,
  FaHome,
  FaImage,
  FaPlusCircle,
  FaRupeeSign,
  FaStar,
  FaSuitcase,
  FaTimes,
  FaTrash,
  FaUpload,
} from 'react-icons/fa';
import DashboardLayout from '../../components/DashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import { agencyProfile } from '../../data/dashboardData';
import {
  addPackage,
  deletePackage,
  updatePackage,
} from '../../store/slices/catalogSlice';
import { updateBookingStatus } from '../../store/slices/bookingSlice';
import { updateFeedback } from '../../store/slices/feedbackSlice';

function useAgencyContext() {
  const user = useSelector((state) => state.auth.user);
  const { agencies, packages, destinations } = useSelector((state) => state.catalog);
  const bookings = useSelector((state) => state.bookings.items);
  const feedback = useSelector((state) => state.feedback.items);

  const isLoggedAgency = user && user.role === 'agency';
  const activeAgencyId = isLoggedAgency ? user.agencyId : 'malabar-heritage';
  const agencyRecord =
    agencies.find((a) => a.id === activeAgencyId) || {
      id: activeAgencyId,
      name: user?.name || agencyProfile.name,
      location: user?.location || agencyProfile.location,
      licenseNo: user?.licenseId || agencyProfile.licenseId,
      status: 'Active',
      rating: 4.9,
      reviewCount: 342,
    };

  const agencyPackages = isLoggedAgency
    ? packages.filter((p) => p.agencyId === activeAgencyId)
    : packages.filter(
        (p) => p.agencyId === 'malabar-heritage' || p.agencyId === 'western-ghats-trails'
      );

  const agencyBookings = isLoggedAgency
    ? bookings.filter((b) => b.agencyId === activeAgencyId)
    : bookings;

  const agencyFeedback = isLoggedAgency
    ? feedback.filter((f) => f.agencyId === activeAgencyId)
    : feedback;

  return {
    agencyRecord,
    agencyPackages,
    agencyBookings,
    agencyFeedback,
    destinations,
    allPackages: packages,
    isLoggedAgency,
  };
}

function AgencyOverview() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { agencyRecord, agencyPackages, agencyBookings } = useAgencyContext();
  const [notice, setNotice] = useState(location.state?.notice || '');

  useEffect(() => {
    if (location.state?.notice) {
      setNotice(location.state.notice);
    }
  }, [location.state]);

  const totalRevenue = agencyBookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + Number(b.amount || 0), 0);

  const stats = [
    {
      label: 'Active Packages',
      value: String(agencyPackages.length).padStart(2, '0'),
      trend: 'Live on TravelEase',
    },
    {
      label: 'Total Bookings',
      value: String(agencyBookings.length).padStart(2, '0'),
      trend: `${agencyBookings.filter((b) => b.status === 'Pending').length} awaiting confirm`,
    },
    {
      label: 'Booking Volume',
      value: `₹${(totalRevenue / 100000).toFixed(1)}L`,
      trend: 'Confirmed & completed',
    },
    {
      label: 'Guest Rating',
      value: `${agencyRecord.rating || 4.8} ★`,
      trend: `${agencyRecord.reviewCount || 0} verified reviews`,
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      {notice && (
        <Alert
          variant="success"
          dismissible
          onClose={() => setNotice('')}
          className="rounded-4 small mb-0"
        >
          {notice}
        </Alert>
      )}
      <div
        className="rounded-4 p-4 p-md-5 text-white d-flex flex-wrap justify-content-between align-items-center gap-3"
        style={{ background: 'linear-gradient(125deg, #073B5C 0%, #073B62 60%, #087F95 100%)' }}
      >
        <div>
          <span className="te-eyebrow text-te-aqua">Partner Studio</span>
          <h2 className="display-6 text-white mb-1">{agencyRecord.name}</h2>
          <p className="text-light text-opacity-80 mb-0 small">
            {agencyRecord.location} · License {agencyRecord.licenseNo || agencyProfile.licenseId}
          </p>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <Link to="/dashboard/agency/packages/new" className="btn btn-te-gold rounded-pill px-4 py-2">
            <FaPlusCircle /> Add New Package
          </Link>
          <Link to="/dashboard/agency/bookings" className="btn btn-outline-light rounded-pill px-4 py-2">
            Manage Bookings
          </Link>
        </div>
      </div>

      <Row className="g-4">
        {stats.map((stat, idx) => (
          <Col key={stat.label} sm={6} xl={3}>
            <Card className="border rounded-4 shadow-sm p-4 h-100 te-hover-lift">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <span className="small text-muted fw-medium">{stat.label}</span>
                <span
                  className="rounded-3 d-inline-flex align-items-center justify-content-center text-te-teal fs-5"
                  style={{ width: '44px', height: '44px', backgroundColor: 'rgba(8,127,149,0.1)' }}
                >
                  {idx === 0 && <FaBoxOpen />}
                  {idx === 1 && <FaCalendarCheck />}
                  {idx === 2 && <FaRupeeSign />}
                  {idx === 3 && <FaStar />}
                </span>
              </div>
              <div className="font-serif fs-2 fw-bold" style={{ color: '#073B5C' }}>
                {stat.value}
              </div>
              <span className="small text-muted">{stat.trend}</span>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="border rounded-4 shadow-sm p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <div>
            <h3 className="h4 mb-0">Package Management</h3>
            <span className="small text-muted">Curated Kerala offerings listed under your agency</span>
          </div>
          <Link to="/dashboard/agency/packages/new" className="btn btn-primary rounded-pill btn-sm px-4">
            + Create Package
          </Link>
        </div>

        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase">
            <tr>
              <th>Package</th>
              <th>Destination</th>
              <th>Duration</th>
              <th>Tariff</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="small">
            {agencyPackages.map((pkg) => (
              <tr key={pkg.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="rounded-2 object-fit-cover"
                      style={{ width: '48px', height: '38px' }}
                    />
                    <div>
                      <strong className="d-block">{pkg.title}</strong>
                      <small className="text-muted">{pkg.travelType}</small>
                    </div>
                  </div>
                </td>
                <td>{pkg.destination}</td>
                <td>{pkg.duration}</td>
                <td className="fw-semibold">₹{Number(pkg.price).toLocaleString('en-IN')}</td>
                <td>
                  <FaStar className="me-1 text-te-gold" size={12} />
                  {pkg.rating}
                </td>
                <td>
                  <StatusBadge status={pkg.status || 'Published'} />
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <Link
                      to={`/dashboard/agency/packages/edit/${pkg.id}`}
                      className="btn btn-outline-primary rounded-pill btn-sm px-3 d-inline-flex align-items-center gap-1"
                    >
                      <FaEdit size={11} /> Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => dispatch(deletePackage(pkg.id))}
                      className="btn btn-outline-danger rounded-pill btn-sm px-3 d-inline-flex align-items-center gap-1"
                      aria-label={`Delete ${pkg.title}`}
                    >
                      <FaTrash size={11} />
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

const compressImageFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const toFourSlots = (pkg) => {
  const list = pkg?.gallery?.length ? pkg.gallery : pkg?.image ? [pkg.image] : [];
  return [list[0] || '', list[1] || '', list[2] || '', list[3] || ''];
};

function AgencyPackageForm({ mode = 'add' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { agencyRecord, destinations, allPackages } = useAgencyContext();
  const existing = mode === 'edit' ? allPackages.find((p) => p.id === id) || allPackages[0] : null;

  const [title, setTitle] = useState(existing?.title || '');
  const [destination, setDestination] = useState(existing?.destination || 'Munnar');
  const [duration, setDuration] = useState(existing?.duration || '4 Days / 3 Nights');
  const [price, setPrice] = useState(existing?.price || 32000);
  const [travelType, setTravelType] = useState(existing?.travelType || 'Luxury');
  const [hotelCategory, setHotelCategory] = useState(
    existing?.hotelCategory || '5-Star Heritage Resort'
  );
  const [transport, setTransport] = useState(existing?.transport || 'Private AC Innova Hycross');
  const [photos, setPhotos] = useState(() =>
    mode === 'edit' && existing ? toFourSlots(existing) : ['', '', '', '']
  );
  const [uploadingImg, setUploadingImg] = useState(false);
  const [summary, setSummary] = useState(existing?.summary || '');
  const [includedText, setIncludedText] = useState(
    existing?.included ? existing.included.join('\n') : ''
  );
  const [excludedText, setExcludedText] = useState(
    existing?.excluded ? existing.excluded.join('\n') : ''
  );
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    setSaveError('');
    if (mode === 'edit' && existing) {
      setTitle(existing.title || '');
      setDestination(existing.destination || 'Munnar');
      setDuration(existing.duration || '4 Days / 3 Nights');
      setPrice(existing.price || 32000);
      setTravelType(existing.travelType || 'Luxury');
      setHotelCategory(existing.hotelCategory || '5-Star Heritage Resort');
      setTransport(existing.transport || 'Private AC Innova Hycross');
      setPhotos(toFourSlots(existing));
      setSummary(existing.summary || '');
      setIncludedText(existing.included ? existing.included.join('\n') : '');
      setExcludedText(existing.excluded ? existing.excluded.join('\n') : '');
    } else if (mode === 'add') {
      setTitle('');
      setDestination('Munnar');
      setDuration('4 Days / 3 Nights');
      setPrice(32000);
      setTravelType('Luxury');
      setHotelCategory('5-Star Heritage Resort');
      setTransport('Private AC Innova Hycross');
      setPhotos(['', '', '', '']);
      setSummary('');
      setIncludedText('');
      setExcludedText('');
    }
  }, [mode, existing?.id]);

  const handleSlotUpload = async (slotIndex, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    setSaveError('');
    try {
      const dataUrl = await compressImageFile(file);
      setPhotos((prev) => prev.map((val, i) => (i === slotIndex ? dataUrl : val)));
    } catch {
      setSaveError('Unable to read that image file. Please try another JPG or PNG image.');
    } finally {
      e.target.value = '';
      setUploadingImg(false);
    }
  };

  const handleMultiUpload = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    if (files.length === 0) return;
    setUploadingImg(true);
    setSaveError('');
    try {
      const uploaded = await Promise.all(files.map((f) => compressImageFile(f)));
      setPhotos((prev) => {
        const next = [...prev];
        let uIdx = 0;
        for (let i = 0; i < 4 && uIdx < uploaded.length; i += 1) {
          if (!next[i]) {
            next[i] = uploaded[uIdx];
            uIdx += 1;
          }
        }
        for (let i = 0; i < 4 && uIdx < uploaded.length; i += 1) {
          next[i] = uploaded[uIdx];
          uIdx += 1;
        }
        return next;
      });
    } catch {
      setSaveError('Unable to process one of the selected images.');
    } finally {
      e.target.value = '';
      setUploadingImg(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedPhotos = photos.map((p) => p.trim()).filter(Boolean);
    if (cleanedPhotos.length === 0) {
      setSaveError('Please upload or add at least 1 package photo.');
      return;
    }

    setSaving(true);
    setSaveError('');

    const daysMatch = duration.match(/\d+/);
    const days = daysMatch ? Number(daysMatch[0]) : 3;

    const payload = {
      title,
      destination,
      duration,
      days,
      price: Number(price),
      travelType,
      hotelCategory,
      transport,
      summary,
      image: cleanedPhotos[0],
      gallery: cleanedPhotos,
      included: includedText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      excluded: excludedText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (mode === 'edit' && existing) {
        const res = await dispatch(updatePackage({ id: existing.id, updates: payload }));
        if (updatePackage.fulfilled.match(res)) {
          navigate('/dashboard/agency', {
            state: { notice: `Updated the package "${title}".` },
          });
        } else {
          setSaveError(res.payload || 'Failed to update package. Please try again.');
        }
      } else {
        const res = await dispatch(
          addPackage({
            ...payload,
            agencyId: agencyRecord.id,
            agencyName: agencyRecord.name,
          })
        );
        if (addPackage.fulfilled.match(res)) {
          navigate('/dashboard/agency', {
            state: { notice: `Published the package "${title}".` },
          });
        } else {
          setSaveError(res.payload || 'Failed to publish package. Please try again.');
        }
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="h3 mb-1">
            {mode === 'edit' ? 'Edit Tour Package' : 'Add New Kerala Tour Package'}
          </h2>
          <p className="small text-muted mb-0">
            {mode === 'edit'
              ? `Updating details for "${existing?.title}"`
              : 'Craft an editorial itinerary with transparent inclusions and pricing.'}
          </p>
        </div>
        <Link to="/dashboard/agency" className="btn btn-outline-primary rounded-pill btn-sm px-3">
          ← Back to Packages
        </Link>
      </div>

      {saveError && (
        <Alert variant="danger" className="small rounded-3">
          {saveError}
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={8}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Package Title</Form.Label>
              <Form.Control
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Munnar Tea Estate & Kolukkumalai Sunrise Escape"
                required
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Kerala Destination</Form.Label>
              <Form.Select value={destination} onChange={(e) => setDestination(e.target.value)}>
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Duration</Form.Label>
              <Form.Control
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Price per Guest (₹)</Form.Label>
              <Form.Control
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Travel Style</Form.Label>
              <Form.Select value={travelType} onChange={(e) => setTravelType(e.target.value)}>
                <option>Luxury</option>
                <option>Honeymoon</option>
                <option>Family</option>
                <option>Adventure</option>
                <option>Wellness</option>
                <option>Cultural</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Stay / Resort Category</Form.Label>
              <Form.Control
                value={hotelCategory}
                onChange={(e) => setHotelCategory(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Included Transport</Form.Label>
              <Form.Control
                value={transport}
                onChange={(e) => setTransport(e.target.value)}
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <div className="p-3 p-md-4 rounded-4 border bg-te-pearl">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                  <Form.Label className="small fw-semibold d-flex align-items-center gap-2 mb-0">
                    <FaImage className="text-te-teal" /> Package Photos (Up to 4 Images)
                  </Form.Label>
                  <small className="text-muted">
                    Photo 1 is the cover image. Only the photos you add here will appear in the package gallery.
                  </small>
                </div>
                <div>
                  <Form.Label
                    htmlFor="pkg-multi-upload"
                    className="btn btn-primary rounded-pill btn-sm px-3 d-inline-flex align-items-center gap-2 mb-0"
                    style={{ cursor: 'pointer' }}
                  >
                    <FaUpload size={11} />
                    <span>{uploadingImg ? 'Processing...' : 'Upload Up to 4 Photos'}</span>
                  </Form.Label>
                  <Form.Control
                    id="pkg-multi-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleMultiUpload}
                    className="d-none"
                  />
                </div>
              </div>

              <Row className="g-3">
                {photos.map((photo, idx) => (
                  <Col key={idx} sm={6} lg={3}>
                    <div className="bg-white rounded-3 border p-2 h-100 d-flex flex-column gap-2">
                      <div
                        className="position-relative rounded-2 overflow-hidden bg-light d-flex align-items-center justify-content-center"
                        style={{ height: '115px' }}
                      >
                        {photo ? (
                          <>
                            <img
                              src={photo}
                              alt={`Package slot ${idx + 1}`}
                              className="w-100 h-100 object-fit-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setPhotos((prev) => prev.map((v, i) => (i === idx ? '' : v)))
                              }
                              className="btn btn-dark btn-sm rounded-circle position-absolute top-0 end-0 m-1 p-0 d-flex align-items-center justify-content-center"
                              style={{ width: '24px', height: '24px', opacity: 0.85 }}
                              aria-label={`Remove photo ${idx + 1}`}
                            >
                              <FaTimes size={10} />
                            </button>
                          </>
                        ) : (
                          <span className="small text-muted">
                            {idx === 0 ? 'Cover Photo' : `Photo ${idx + 1} (Optional)`}
                          </span>
                        )}
                      </div>

                      <Form.Label
                        htmlFor={`pkg-slot-upload-${idx}`}
                        className="btn btn-outline-primary rounded-pill btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1 mb-0"
                        style={{ cursor: 'pointer', fontSize: '0.75rem' }}
                      >
                        <FaUpload size={10} />
                        <span>{photo ? `Replace #${idx + 1}` : `Upload #${idx + 1}`}</span>
                      </Form.Label>
                      <Form.Control
                        id={`pkg-slot-upload-${idx}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleSlotUpload(idx, e)}
                        className="d-none"
                      />

                      <Form.Control
                        size="sm"
                        value={photo.startsWith('data:') ? '' : photo}
                        onChange={(e) =>
                          setPhotos((prev) =>
                            prev.map((v, i) => (i === idx ? e.target.value : v))
                          )
                        }
                        placeholder={
                          photo.startsWith('data:') ? 'Uploaded image ready' : 'Or paste image URL'
                        }
                        style={{ fontSize: '0.75rem' }}
                      />
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>

          <Col xs={12}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Package Narrative & Summary</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe the sensory highlights, accommodations, and local experiences..."
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Included Services (One per line)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={includedText}
                onChange={(e) => setIncludedText(e.target.value)}
                placeholder="Luxury accommodation&#10;Daily gourmet breakfast&#10;Private chauffeur transfers"
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label className="small fw-semibold">Excluded Services (One per line)</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={excludedText}
                onChange={(e) => setExcludedText(e.target.value)}
                placeholder="Airfare / Rail tickets&#10;Personal spa sessions"
              />
            </Form.Group>
          </Col>

          <Col xs={12} className="pt-2 d-flex gap-2">
            <button
              type="submit"
              disabled={saving || uploadingImg}
              className="btn btn-primary rounded-pill px-5 py-2"
            >
              {saving
                ? 'Saving...'
                : mode === 'edit'
                  ? 'Save Package Updates'
                  : 'Publish Package'}
            </button>
            <Link to="/dashboard/agency" className="btn btn-outline-primary rounded-pill px-4 py-2">
              Cancel
            </Link>
          </Col>
        </Row>
      </Form>
    </Card>
  );
}

function AgencyBookingsPage() {
  const dispatch = useDispatch();
  const { agencyBookings } = useAgencyContext();

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <div className="mb-4">
        <h2 className="h3 mb-1">Manage Customer Bookings</h2>
        <p className="small text-muted mb-0">
          Review traveler reservations, departure dates, and update booking statuses.
        </p>
      </div>

      <Table responsive hover className="align-middle mb-0">
        <thead className="table-light small text-uppercase">
          <tr>
            <th>Booking ID</th>
            <th>Guest</th>
            <th>Tour Package</th>
            <th>Departure</th>
            <th>Guests</th>
            <th>Total</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="small">
          {agencyBookings.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center text-muted py-4">
                No customer bookings for your packages yet.
              </td>
            </tr>
          ) : (
            agencyBookings.map((b) => (
              <tr key={b.id}>
                <td className="fw-semibold">{b.id}</td>
                <td>
                  <strong className="d-block">{b.customerName}</strong>
                  <small className="text-muted">{b.customerEmail}</small>
                </td>
                <td>{b.packageTitle}</td>
                <td>{b.travelDates}</td>
                <td>{b.guests}</td>
                <td className="fw-semibold">₹{Number(b.amount).toLocaleString('en-IN')}</td>
                <td><StatusBadge status={b.status} /></td>
                <td>
                  <div className="d-flex gap-2">
                    {b.status === 'Pending' || b.status === 'Upcoming' ? (
                      <button
                        type="button"
                        onClick={() => dispatch(updateBookingStatus({ id: b.id, status: 'Confirmed' }))}
                        className="btn btn-outline-success rounded-pill btn-sm px-3"
                      >
                        Confirm
                      </button>
                    ) : b.status === 'Confirmed' ? (
                      <button
                        type="button"
                        onClick={() => dispatch(updateBookingStatus({ id: b.id, status: 'Completed' }))}
                        className="btn btn-outline-primary rounded-pill btn-sm px-3"
                      >
                        Complete
                      </button>
                    ) : (
                      <span className="small text-muted">—</span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Card>
  );
}

function AgencyFeedbackPage() {
  const dispatch = useDispatch();
  const { agencyFeedback } = useAgencyContext();
  const [replyDrafts, setReplyDrafts] = useState({});

  const handleReply = (id) => {
    const reply = (replyDrafts[id] || '').trim();
    if (!reply) return;
    dispatch(updateFeedback({ id, updates: { agencyReply: reply, status: 'Published' } }));
    setReplyDrafts((prev) => ({ ...prev, [id]: '' }));
  };

  return (
    <Card className="border rounded-4 shadow-sm p-4">
      <h2 className="h3 mb-1">Customer Feedback</h2>
      <p className="small text-muted mb-4">
        Guest reviews and ratings left for your Kerala packages.
      </p>

      <div className="d-flex flex-column gap-3">
        {agencyFeedback.map((fb) => (
          <div key={fb.id} className="p-4 rounded-4 border bg-te-pearl">
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
              <div>
                <h3 className="h6 mb-1">{fb.packageTitle}</h3>
                <small className="text-muted">
                  By <strong>{fb.customerName}</strong> · {fb.date}
                </small>
              </div>
              <div className="d-flex align-items-center gap-3">
                <span className="small fw-semibold">
                  <FaStar className="me-1 text-te-gold" />
                  {fb.rating}.0
                </span>
                <StatusBadge status={fb.status} />
              </div>
            </div>
            <p className="small text-dark mb-2">“{fb.comment}”</p>
            {fb.agencyReply ? (
              <div className="p-2 px-3 rounded-2 bg-white border small text-muted">
                <strong className="text-dark">Your Reply:</strong> {fb.agencyReply}
              </div>
            ) : (
              <div className="d-flex gap-2 mt-2">
                <Form.Control
                  size="sm"
                  placeholder="Write a warm agency response..."
                  value={replyDrafts[fb.id] || ''}
                  onChange={(e) =>
                    setReplyDrafts((prev) => ({ ...prev, [fb.id]: e.target.value }))
                  }
                />
                <button
                  type="button"
                  onClick={() => handleReply(fb.id)}
                  className="btn btn-primary btn-sm rounded-pill px-3 text-nowrap"
                >
                  Send Reply
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function AgencyDashboard() {
  const { agencyRecord } = useAgencyContext();

  const navItems = [
    { to: '/dashboard/agency', label: 'Overview & Packages', icon: <FaHome />, end: true },
    { to: '/dashboard/agency/packages/new', label: 'Add Package', icon: <FaPlusCircle /> },
    { to: '/dashboard/agency/packages/edit/pkg-munnar-mist-royal', label: 'Edit Package', icon: <FaEdit /> },
    { to: '/dashboard/agency/bookings', label: 'Manage Bookings', icon: <FaSuitcase /> },
    { to: '/dashboard/agency/feedback', label: 'Customer Feedback', icon: <FaCommentDots /> },
  ];

  return (
    <DashboardLayout
      portalTitle="Travel Agency Dashboard"
      roleLabel="Agency Portal"
      userName={agencyRecord.name}
      userSubtitle={agencyRecord.location}
      navItems={navItems}
    >
      <Routes>
        <Route index element={<AgencyOverview />} />
        <Route path="packages/new" element={<AgencyPackageForm mode="add" />} />
        <Route path="packages/edit/:id" element={<AgencyPackageForm mode="edit" />} />
        <Route path="bookings" element={<AgencyBookingsPage />} />
        <Route path="feedback" element={<AgencyFeedbackPage />} />
      </Routes>
    </DashboardLayout>
  );
}
