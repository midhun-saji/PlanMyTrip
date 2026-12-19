import { Badge, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaClock, FaStar, FaBuilding } from 'react-icons/fa';

export default function PackageCard({ pkg }) {
  return (
    <Card className="border rounded-4 shadow-sm overflow-hidden h-100 te-hover-lift">
      <div className="position-relative overflow-hidden te-media-zoom" style={{ height: '225px' }}>
        <Card.Img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          className="w-100 h-100 object-fit-cover rounded-0"
        />
        <Badge
          pill
          bg="primary"
          className="position-absolute top-0 start-0 m-3 px-3 py-2 text-uppercase"
          style={{ letterSpacing: '0.06em', opacity: 0.92 }}
        >
          {pkg.destination}
        </Badge>
        <Badge
          pill
          bg="light"
          text="dark"
          className="position-absolute top-0 end-0 m-3 px-3 py-2 shadow-sm"
        >
          {pkg.travelType}
        </Badge>
      </div>

      <Card.Body className="p-4 d-flex flex-column">
        <div className="small fw-semibold text-te-teal d-flex align-items-center gap-1 mb-2">
          <FaBuilding size={11} />
          <span>{pkg.agencyName}</span>
        </div>

        <h3 className="h5 fw-semibold lh-sm mb-3">{pkg.title}</h3>

        <div className="d-flex justify-content-between align-items-center small text-muted pb-3 mb-3 border-bottom">
          <span className="d-inline-flex align-items-center gap-1">
            <FaClock size={12} className="text-te-teal" />
            {pkg.duration}
          </span>
          <span className="fw-semibold text-dark d-inline-flex align-items-center gap-1">
            <FaStar className="text-te-gold" size={13} />
            {pkg.rating}
            <span className="fw-normal text-muted">({pkg.reviewCount})</span>
          </span>
        </div>

        <div className="mt-auto d-flex align-items-end justify-content-between gap-2">
          <div>
            <span className="d-block text-muted" style={{ fontSize: '0.72rem' }}>
              Starting from
            </span>
            <span className="font-serif fs-4 fw-bold" style={{ color: '#073B5C' }}>
              ₹{pkg.price.toLocaleString('en-IN')}
            </span>
          </div>

          <Link
            to={`/packages/${pkg.id}`}
            className="btn btn-primary rounded-pill btn-sm px-4 py-2"
          >
            View Details
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
}
