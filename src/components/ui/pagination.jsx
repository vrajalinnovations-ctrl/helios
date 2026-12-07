import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const DOTS = '…';
const getRange = (currentPage, totalPages, siblingCount = 1) => {
  const totalNumbers = siblingCount * 2 + 5;
  if (totalNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

  const showLeftDots = leftSiblingIndex > 2;
  const showRightDots = rightSiblingIndex < totalPages - 1;

  const firstPageIndex = 1;
  const lastPageIndex = totalPages;

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 3 + 2 * siblingCount;
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
    return [...leftRange, DOTS, totalPages];
  }

  if (showLeftDots && !showRightDots) {
    const rightItemCount = 3 + 2 * siblingCount;
    const rightRange = Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + 1 + i);
    return [firstPageIndex, DOTS, ...rightRange];
  }

  return [
    firstPageIndex,
    DOTS,
    ...Array.from({ length: rightSiblingIndex - leftSiblingIndex + 1 }, (_, i) => leftSiblingIndex + i),
    DOTS,
    lastPageIndex,
  ];
};

const colorTokens = {
  primary: {
    base: 'text-primary',
    hover: 'hover:bg-primary/10',
    soft: 'bg-primary/10 text-primary',
    ring: 'focus-visible:ring-primary/40',
    border: 'border-primary/30',
    solid: 'bg-primary text-white',
  },
  secondary: {
    base: 'text-zinc-600 dark:text-zinc-300',
    hover: 'hover:bg-zinc-100 dark:hover:bg-white/10',
    soft: 'bg-zinc-950/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-200',
    ring: 'focus-visible:ring-zinc-900/25 dark:focus-visible:ring-white/25',
    border: 'border-zinc-950/10 dark:border-white/10',
    solid: 'bg-zinc-900 text-white dark:bg-white/20 dark:text-zinc-100 dark:ring-1 dark:ring-inset dark:ring-white/15',
  },
  success: {
    base: 'text-emerald-700 dark:text-emerald-400',
    hover: 'hover:bg-emerald-500/10',
    soft: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    ring: 'focus-visible:ring-emerald-600/40',
    border: 'border-emerald-500/25',
    solid: 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950',
  },
  danger: {
    base: 'text-red-600 dark:text-red-400',
    hover: 'hover:bg-red-500/10',
    soft: 'bg-red-500/10 text-red-600 dark:text-red-300',
    ring: 'focus-visible:ring-red-600/40',
    border: 'border-red-500/25',
    solid: 'bg-red-600 text-white',
  },
  warning: {
    base: 'text-amber-700 dark:text-amber-400',
    hover: 'hover:bg-amber-500/10',
    soft: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    ring: 'focus-visible:ring-amber-500/40',
    border: 'border-amber-500/25',
    solid: 'bg-amber-600 text-white',
  },
  info: {
    base: 'text-cyan-700 dark:text-cyan-400',
    hover: 'hover:bg-cyan-500/10',
    soft: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    ring: 'focus-visible:ring-cyan-500/40',
    border: 'border-cyan-500/25',
    solid: 'bg-cyan-700 text-white',
  },
  purple: {
    base: 'text-violet-700 dark:text-violet-400',
    hover: 'hover:bg-violet-500/10',
    soft: 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
    ring: 'focus-visible:ring-violet-500/40',
    border: 'border-violet-500/25',
    solid: 'bg-violet-600 text-white',
  },
  pink: {
    base: 'text-pink-700 dark:text-pink-400',
    hover: 'hover:bg-pink-500/10',
    soft: 'bg-pink-500/10 text-pink-700 dark:text-pink-300',
    ring: 'focus-visible:ring-pink-500/40',
    border: 'border-pink-500/25',
    solid: 'bg-pink-600 text-white',
  },
  teal: {
    base: 'text-teal-700 dark:text-teal-400',
    hover: 'hover:bg-teal-500/10',
    soft: 'bg-teal-500/10 text-teal-700 dark:text-teal-300',
    ring: 'focus-visible:ring-teal-500/40',
    border: 'border-teal-500/25',
    solid: 'bg-teal-700 text-white',
  },
  indigo: {
    base: 'text-indigo-700 dark:text-indigo-400',
    hover: 'hover:bg-indigo-500/10',
    soft: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    ring: 'focus-visible:ring-indigo-500/40',
    border: 'border-indigo-500/25',
    solid: 'bg-indigo-600 text-white',
  },
};

const sizeMap = {
  sm: 'h-8 min-w-8 text-xs',
  md: 'h-9 min-w-9 text-sm',
  lg: 'h-10 min-w-10 text-base',
};

const baseItemCls =
  'inline-flex items-center justify-center shrink-0 select-none font-mono font-medium tabular-nums focus-visible:outline-none focus-visible:ring-2 transition-colors duration-150 ease-out disabled:opacity-45 disabled:cursor-not-allowed';

const PageBtn = ({ children, active, disabled, onClick, size, color, variant, segmented, ...props }) => {
  const tok = colorTokens[color] || colorTokens.secondary;
  const sizing = sizeMap[size] || sizeMap.md;

  let shapeCls = 'rounded-lg';
  if (variant === 'pill') shapeCls = 'rounded-full';
  if (variant === 'minimal' || segmented) shapeCls = 'rounded-none';

  let styleCls = `px-2.5 ${tok.base} ${tok.hover} ${tok.ring}`;
  if (variant === 'outline' || variant === 'bordered') {
    styleCls = `px-2.5 ${tok.base} border ${tok.border} ${tok.hover} ${tok.ring}`;
  } else if (variant === 'soft') {
    styleCls = `px-2.5 ${tok.soft} ${tok.hover} ${tok.ring}`;
  } else if (variant === 'solid') {
    styleCls = `px-2.5 ${active ? tok.solid : `${tok.base} ${tok.hover}`} ${tok.ring}`;
  } else if (variant === 'minimal') {
    styleCls = `px-2 ${tok.base} ${tok.hover} ${tok.ring} border-b-2 ${active ? 'border-current' : 'border-transparent'}`;
  } else if (variant === 'compact') {
    styleCls = `px-2 ${tok.base} ${tok.hover} ${tok.ring}`;
  }

  const activeCls =
    active && variant !== 'minimal' && variant !== 'solid'
      ? `${tok.solid} border-transparent`
      : '';

  const disabledCls = disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer';

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${baseItemCls} ${sizing} ${shapeCls} ${styleCls} ${activeCls} ${disabledCls}`}
      onClick={disabled ? undefined : onClick}
      aria-current={active ? 'page' : undefined}
      {...props}
    >
      {children}
    </button>
  );
};

const NavIcon = ({ type }) => {
  if (type === 'first') return <ChevronsLeft size={14} strokeWidth={1.75} aria-hidden />;
  if (type === 'prev') return <ChevronLeft size={14} strokeWidth={1.75} aria-hidden />;
  if (type === 'next') return <ChevronRight size={14} strokeWidth={1.75} aria-hidden />;
  if (type === 'last') return <ChevronsRight size={14} strokeWidth={1.75} aria-hidden />;
  return null;
};

const Pagination = ({
  total = 120,
  page,
  currentPage,
  onChange,
  onPageChange,
  pageSize = 10,
  siblingCount = 1,
  variant = 'basic',
  color = 'secondary',
  size = 'md',
  showEdges = false,
  showFirstLast = false,
  showInfo = false,
  showJump = false,
  fullWidth = false,
  className = '',
}) => {
  const [jumpInput, setJumpInput] = useState('');
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const resolvedPage = page ?? currentPage ?? 1;
  const current = clamp(resolvedPage, 1, totalPages);
  const range = getRange(current, totalPages, siblingCount);

  const handlePageChange = onChange || onPageChange || (() => {});

  const itemVariant =
    variant === 'pill' ||
    variant === 'outline' ||
    variant === 'soft' ||
    variant === 'solid' ||
    variant === 'minimal' ||
    variant === 'bordered' ||
    variant === 'compact'
      ? variant
      : undefined;

  const withIcons = variant === 'icons';
  const segmented = variant === 'segmented';
  const containerCls = segmented
    ? 'inline-flex max-w-full overflow-x-auto rounded-xl border border-zinc-950/10 dark:border-white/10 bg-zinc-50/70 dark:bg-white/5 divide-x divide-zinc-950/10 dark:divide-white/10'
    : 'inline-flex flex-wrap items-center gap-1.5';

  const jump = (p) => handlePageChange(clamp(p, 1, totalPages));

  const startItem = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const endItem = Math.min(total, current * pageSize);

  const submitJump = (e) => {
    e.preventDefault();
    const num = Number.parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      jump(num);
      setJumpInput('');
    }
  };

  return (
    <nav
      className={`${fullWidth ? 'w-full flex flex-wrap items-center justify-between gap-3' : 'inline-flex flex-wrap items-center gap-3 max-w-full'} ${className}`}
      aria-label="Pagination"
    >
      {showInfo && (
        <span className="text-xs text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
          Showing{' '}
          <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {startItem}–{endItem}
          </span>{' '}
          of <span className="font-mono tabular-nums">{total}</span>
        </span>
      )}

      <div className={containerCls}>
        {(showEdges || showFirstLast || withIcons || segmented) && (
          <PageBtn
            size={size}
            color={color}
            variant={itemVariant}
            segmented={segmented}
            disabled={current === 1}
            onClick={() => jump(1)}
            aria-label="First page"
          >
            {withIcons || showFirstLast || segmented ? <NavIcon type="first" /> : 'First'}
          </PageBtn>
        )}
        <PageBtn
          size={size}
          color={color}
          variant={itemVariant}
          segmented={segmented}
          disabled={current === 1}
          onClick={() => jump(current - 1)}
          aria-label="Previous page"
        >
          {withIcons || segmented ? <NavIcon type="prev" /> : 'Prev'}
        </PageBtn>

        {range.map((p, idx) =>
          p === DOTS ? (
            <span
              key={`d-${idx}`}
              className="inline-flex items-center justify-center px-1.5 text-xs text-zinc-500 dark:text-zinc-400 select-none"
              aria-hidden
            >
              {DOTS}
            </span>
          ) : (
            <PageBtn
              key={p}
              size={size}
              color={color}
              variant={itemVariant}
              segmented={segmented}
              active={p === current}
              onClick={() => jump(p)}
              aria-label={`Page ${p}`}
            >
              {p}
            </PageBtn>
          )
        )}

        <PageBtn
          size={size}
          color={color}
          variant={itemVariant}
          segmented={segmented}
          disabled={current === totalPages}
          onClick={() => jump(current + 1)}
          aria-label="Next page"
        >
          {withIcons || segmented ? <NavIcon type="next" /> : 'Next'}
        </PageBtn>
        {(showEdges || showFirstLast || withIcons || segmented) && (
          <PageBtn
            size={size}
            color={color}
            variant={itemVariant}
            segmented={segmented}
            disabled={current === totalPages}
            onClick={() => jump(totalPages)}
            aria-label="Last page"
          >
            {withIcons || showFirstLast || segmented ? <NavIcon type="last" /> : 'Last'}
          </PageBtn>
        )}
      </div>

      {showJump && (
        <form onSubmit={submitJump} className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <span>Go to</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            placeholder={String(current)}
            aria-label="Jump to page"
            className="w-12 h-8 px-2 rounded-lg border border-zinc-950/10 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-center font-mono text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-primary/50"
          />
        </form>
      )}
    </nav>
  );
};

export default Pagination;
