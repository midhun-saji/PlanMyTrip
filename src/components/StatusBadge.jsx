import { Badge } from 'react-bootstrap';

const BADGE_VARIANTS = {
  confirmed: 'bg-success-subtle text-success',
  active: 'bg-success-subtle text-success',
  approved: 'bg-success-subtle text-success',
  published: 'bg-success-subtle text-success',
  upcoming: 'bg-info-subtle text-info-emphasis',
  featured: 'bg-info-subtle text-info-emphasis',
  pending: 'bg-warning-subtle text-warning-emphasis',
  review: 'bg-warning-subtle text-warning-emphasis',
  awaiting: 'bg-warning-subtle text-warning-emphasis',
  completed: 'bg-primary-subtle text-primary-emphasis',
  cancelled: 'bg-danger-subtle text-danger',
  suspended: 'bg-danger-subtle text-danger',
};

export default function StatusBadge({ status }) {
  const key = Object.keys(BADGE_VARIANTS).find((k) =>
    status.toLowerCase().includes(k)
  );
  const cls = key ? BADGE_VARIANTS[key] : 'bg-secondary-subtle text-secondary';

  return (
    <Badge pill bg="" className={`${cls} px-3 py-2 fw-semibold`}>
      {status}
    </Badge>
  );
}
