import { Home } from 'lucide-react';
import Breadcrumbs from './breadcrumbs';

/**
 * Consistent dashboard page header with optional live badge, actions, and breadcrumb trail.
 */
const PageHeader = ({
  title,
  subtitle,
  badge,
  trail = [],
  actions,
  className = '',
}) => {
  const breadcrumbItems = [
    { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
    ...trail,
  ];

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            {title}
          </h1>
          {badge}
        </div>
        {subtitle && (
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        {actions}
        {trail.length > 0 && <Breadcrumbs items={breadcrumbItems} />}
      </div>
    </div>
  );
};

export default PageHeader;
