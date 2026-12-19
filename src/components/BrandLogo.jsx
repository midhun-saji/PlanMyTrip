import { Link } from 'react-router-dom';
import { FaCompass } from 'react-icons/fa';

export default function BrandLogo({ subtitle = 'Kerala Journeys', className = '' }) {
  return (
    <Link to="/" className={`d-inline-flex align-items-center gap-2 text-white ${className}`}>
      <span
        className="d-inline-flex align-items-center justify-content-center rounded-3 text-te-gold border"
        style={{
          width: '38px',
          height: '38px',
          backgroundColor: 'rgba(217, 173, 105, 0.16)',
          borderColor: '#D9AD69',
        }}
      >
        <FaCompass size={18} />
      </span>
      <span className="lh-1">
        <span className="font-serif fs-4 fw-bold d-block text-white">TravelEase</span>
        <span
          className="text-uppercase text-te-aqua d-block mt-1"
          style={{ fontSize: '0.58rem', letterSpacing: '0.2em' }}
        >
          {subtitle}
        </span>
      </span>
    </Link>
  );
}
