import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Breadcrumbs = ({
  items = [],
  separator = <ChevronRight size={14} strokeWidth={1.5} className="text-zinc-400 dark:text-zinc-500 shrink-0" />,
  variant = 'ghost',
  size = 'md',
  className = '',
}) => {
  if (!items || items.length === 0) return null;

  const containerStyles = {
    ghost: '',
    solid: 'bg-zinc-100 dark:bg-zinc-900 border border-zinc-950/10 dark:border-white/10 px-3 py-1.5 rounded-lg',
    bordered: 'border border-zinc-950/10 dark:border-white/10 px-3 py-1.5 rounded-lg',
  };

  const sizeStyles = {
    sm: 'text-xs gap-1.5',
    md: 'text-xs sm:text-sm gap-2',
    lg: 'text-sm gap-2',
  };

  return (
    <nav aria-label="Breadcrumb" className={`inline-flex items-center font-medium ${containerStyles[variant] || ''} ${className}`}>
      <ol className={`flex items-center flex-wrap ${sizeStyles[size] || sizeStyles.md}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5 sm:gap-2">
              {index > 0 && (
                <span className="flex items-center text-zinc-400 dark:text-zinc-500" aria-hidden="true">
                  {separator}
                </span>
              )}

              {isLast || !item.href ? (
                <span className="flex items-center gap-1.5 text-primary font-medium truncate">
                  {item.icon && <span className="shrink-0">{item.icon}</span>}
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-150 ease-out truncate"
                >
                  {item.icon && <span className="shrink-0">{item.icon}</span>}
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
