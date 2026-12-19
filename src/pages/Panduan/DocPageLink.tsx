import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function DocPageLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] underline-offset-4 hover:underline"
    >
      {label}
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}
