import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackLinkProps {
  label: string;
  to?: string;
  onClick?: () => void;
  className?: string;
}

const BASE_CLASSES =
  'inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-[#0077B6] transition-colors cursor-pointer';

export default function BackLink({
  label,
  to,
  onClick,
  className = '',
}: BackLinkProps) {
  if (to) {
    return (
      <Link to={to} className={`${BASE_CLASSES} ${className}`.trim()}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${BASE_CLASSES} ${className}`.trim()}
    >
      <ArrowLeft size={16} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
