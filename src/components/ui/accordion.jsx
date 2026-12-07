import React, { useState, useCallback, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Accordion = ({
  items = [],
  defaultOpenIds = [],
  variant = 'default',
  rounded = 'lg',
  allowMultiple = false,
  className = '',
  color = '',
  density = 'md',
  separated = false,
  showControls = false,
  chevronPosition = 'right',
}) => {
  const [openIds, setOpenIds] = useState(new Set(defaultOpenIds));
  const headerRefs = useRef([]);

  const toggle = useCallback(
    (id) => {
      setOpenIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          if (!allowMultiple) next.clear();
          next.add(id);
        }
        return next;
      });
    },
    [allowMultiple]
  );

  const containerBase = 'w-full overflow-hidden';
  const r = rounded === 'xl' ? 'rounded-xl' : rounded === 'md' ? 'rounded-md' : 'rounded-lg';
  const pad = density === 'sm' ? 'px-4 py-2.5' : density === 'lg' ? 'px-5 py-4' : 'px-4 py-3';

  const colorMap = {
    Indigo: {
      softBg: 'bg-indigo-500/5',
      softText: 'text-indigo-700 dark:text-indigo-300',
      softBorder: 'border border-indigo-500/15',
      border: 'border-indigo-500',
      grad: 'from-indigo-600 to-indigo-700',
      divide: 'divide-indigo-500/15',
    },
    Emerald: {
      softBg: 'bg-emerald-500/5',
      softText: 'text-emerald-700 dark:text-emerald-300',
      softBorder: 'border border-emerald-500/15',
      border: 'border-emerald-500',
      grad: 'from-emerald-600 to-emerald-700',
      divide: 'divide-emerald-500/15',
    },
    Rose: {
      softBg: 'bg-red-500/5',
      softText: 'text-red-700 dark:text-red-300',
      softBorder: 'border border-red-500/15',
      border: 'border-red-500',
      grad: 'from-red-600 to-red-700',
      divide: 'divide-red-500/15',
    },
    Amber: {
      softBg: 'bg-amber-500/5',
      softText: 'text-amber-700 dark:text-amber-300',
      softBorder: 'border border-amber-500/15',
      border: 'border-amber-500',
      grad: 'from-amber-600 to-amber-700',
      divide: 'divide-amber-500/15',
    },
    Cyan: {
      softBg: 'bg-cyan-500/5',
      softText: 'text-cyan-700 dark:text-cyan-300',
      softBorder: 'border border-cyan-500/15',
      border: 'border-cyan-500',
      grad: 'from-cyan-600 to-cyan-700',
      divide: 'divide-cyan-500/15',
    },
    Slate: {
      softBg: 'bg-zinc-500/5',
      softText: 'text-zinc-800 dark:text-zinc-200',
      softBorder: 'border border-zinc-500/15',
      border: 'border-zinc-500',
      grad: 'from-zinc-700 to-zinc-800',
      divide: 'divide-zinc-500/15',
    },
    Purple: {
      softBg: 'bg-violet-500/5',
      softText: 'text-violet-700 dark:text-violet-300',
      softBorder: 'border border-violet-500/15',
      border: 'border-violet-500',
      grad: 'from-violet-600 to-violet-700',
      divide: 'divide-violet-500/15',
    },
    Pink: {
      softBg: 'bg-pink-500/5',
      softText: 'text-pink-700 dark:text-pink-300',
      softBorder: 'border border-pink-500/15',
      border: 'border-pink-500',
      grad: 'from-pink-600 to-pink-700',
      divide: 'divide-pink-500/15',
    },
    Teal: {
      softBg: 'bg-teal-500/5',
      softText: 'text-teal-700 dark:text-teal-300',
      softBorder: 'border border-teal-500/15',
      border: 'border-teal-500',
      grad: 'from-teal-600 to-teal-700',
      divide: 'divide-teal-500/15',
    },
    Primary: {
      softBg: 'bg-primary/10',
      softText: 'text-primary',
      softBorder: 'border border-primary/15',
      border: 'border-primary',
      grad: 'from-primary to-primary-700',
      divide: 'divide-primary/15',
    },
  };

  const normalizedColor = color ? color.charAt(0).toUpperCase() + color.slice(1) : '';
  const col = colorMap[color] || colorMap[normalizedColor] || colorMap.Slate;

  const getWrapperClasses = () => {
    if (separated) return 'space-y-2';

    const baseClasses = `${r} overflow-hidden`;

    switch (variant) {
      case 'bordered':
        return `${baseClasses} border border-zinc-950/10 dark:border-white/10 divide-y divide-zinc-950/10 dark:divide-white/10`;
      case 'shadow':
        return `${baseClasses} border border-zinc-950/10 dark:border-white/10 divide-y divide-zinc-950/10 dark:divide-white/10 shadow-xs dark:shadow-none`;
      case 'flush':
        return `${baseClasses} divide-y divide-zinc-950/10 dark:divide-white/10`;
      case 'ghost':
        return `${baseClasses} divide-y divide-zinc-950/10 dark:divide-white/10`;
      case 'soft-color':
        return `${baseClasses} ${col.softBg} ${col.softText} ${col.softBorder} divide-y ${col.divide}`;
      case 'left-accent':
        return `${baseClasses} border border-zinc-950/10 dark:border-white/10 divide-y divide-zinc-950/10 dark:divide-white/10`;
      case 'gradient':
        return `${baseClasses} border border-zinc-950/10 dark:border-white/10 divide-y divide-zinc-950/10 dark:divide-white/10`;
      default:
        return `${baseClasses} border border-zinc-950/10 dark:border-white/10 divide-y divide-zinc-950/10 dark:divide-white/10`;
    }
  };

  const wrapperCls = getWrapperClasses();

  return (
    <div className={`${containerBase} ${className}`}>
      {showControls && allowMultiple && (
        <div className="mb-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpenIds(new Set(items.map((i, idx) => i.id ?? idx)))}
            className="h-8 px-3 text-xs font-medium rounded-lg border border-zinc-950/10 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-150 cursor-pointer"
          >
            Expand all
          </button>
          <button
            type="button"
            onClick={() => setOpenIds(new Set())}
            className="h-8 px-3 text-xs font-medium rounded-lg border border-zinc-950/10 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-150 cursor-pointer"
          >
            Collapse all
          </button>
        </div>
      )}

      <div className={wrapperCls}>
        {items.map((it, idx) => {
          const itemId = it.id ?? idx;
          const isOpen = openIds.has(itemId);
          const disabled = !!it.disabled;

          const getHeaderClasses = () => {
            let classes = `w-full ${pad} flex items-center gap-3 text-start select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/25 dark:focus-visible:ring-white/25 transition-colors duration-150 ease-out`;

            if (chevronPosition === 'left') {
              classes += ' flex-row-reverse justify-between';
            } else {
              classes += ' justify-between';
            }

            if (disabled) {
              classes += ' opacity-50 cursor-not-allowed';
            }

            switch (variant) {
              case 'soft-color':
                classes += ` ${col.softBg} ${col.softText}`;
                break;
              case 'left-accent':
                classes += ` border-s-4 ${col.border} hover:bg-zinc-50 dark:hover:bg-zinc-800`;
                break;
              case 'gradient':
                classes += ` text-white bg-linear-to-r ${col.grad}`;
                break;
              default:
                classes += ' hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100';
            }
            return classes;
          };

          const headerId = `acc-h-${itemId}`;
          const panelId = `acc-p-${itemId}`;

          const getPanelClasses = () => {
            switch (variant) {
              case 'soft-color':
                return `${col.softBg} ${col.softText}`;
              case 'left-accent':
                return `border-s-4 ${col.border}`;
              case 'gradient':
                return `${col.softBg}`;
              default:
                return '';
            }
          };

          return (
            <div
              key={itemId}
              className={
                separated
                  ? `${r} border border-zinc-950/10 dark:border-white/10 overflow-hidden bg-white dark:bg-zinc-900`
                  : ''
              }
            >
              <button
                type="button"
                id={headerId}
                aria-controls={panelId}
                disabled={disabled}
                onClick={() => {
                  if (!disabled) toggle(itemId);
                }}
                onKeyDown={(e) => {
                  if (disabled) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle(itemId);
                  } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const next = Math.min(items.length - 1, idx + 1);
                    headerRefs.current[next]?.focus();
                  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const prev = Math.max(0, idx - 1);
                    headerRefs.current[prev]?.focus();
                  } else if (e.key === 'Home') {
                    e.preventDefault();
                    headerRefs.current[0]?.focus();
                  } else if (e.key === 'End') {
                    e.preventDefault();
                    headerRefs.current[items.length - 1]?.focus();
                  }
                }}
                ref={(el) => (headerRefs.current[idx] = el)}
                className={getHeaderClasses()}
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {it.icon && <span className="shrink-0 text-zinc-500 dark:text-zinc-400">{it.icon}</span>}
                  <span className="text-sm font-medium truncate">{it.title}</span>
                  {it.badge && <span className="ms-2 shrink-0">{it.badge}</span>}
                </div>

                {chevronPosition !== 'none' && (
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    className={`shrink-0 transition-transform duration-150 ease-out ${
                      isOpen ? 'rotate-180' : ''
                    } ${variant === 'gradient' ? 'text-white' : 'text-zinc-500 dark:text-zinc-400'}`}
                  />
                )}
              </button>

              {isOpen && (
                <div id={panelId} role="region" aria-labelledby={headerId} className={getPanelClasses()}>
                  <div
                    className={`${
                      density === 'lg'
                        ? 'px-5 pb-5 pt-2'
                        : density === 'sm'
                          ? 'px-4 pb-3 pt-1'
                          : 'px-4 pb-4 pt-1'
                    } text-sm text-zinc-600 dark:text-zinc-300 space-y-3`}
                  >
                    {it.media && <div className="rounded-lg overflow-hidden">{it.media}</div>}
                    <div>{it.content}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Accordion;
