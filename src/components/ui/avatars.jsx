import React from 'react';
import { User } from 'lucide-react';

const SIZE_MAP = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-14 h-14 text-lg',
  '2xl': 'w-16 h-16 text-xl',
};

const STATUS_SIZE_MAP = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
  xl: 'h-3.5 w-3.5',
  '2xl': 'h-4 w-4',
};

const RING_SOLID_MAP = {
  primary: 'ring-2 ring-primary',
  emerald: 'ring-2 ring-emerald-500',
  rose: 'ring-2 ring-rose-500',
  amber: 'ring-2 ring-amber-500',
  cyan: 'ring-2 ring-cyan-500',
  slate: 'ring-2 ring-zinc-500',
  purple: 'ring-2 ring-violet-500',
  pink: 'ring-2 ring-pink-500',
  teal: 'ring-2 ring-teal-500',
  indigo: 'ring-2 ring-indigo-500',
};

const RING_GRADIENT_MAP = {
  primary: 'bg-linear-to-br from-primary via-violet-500 to-fuchsia-500',
  emerald: 'bg-linear-to-br from-emerald-400 to-teal-600',
  rose: 'bg-linear-to-br from-rose-500 to-orange-500',
  amber: 'bg-linear-to-br from-amber-400 to-orange-600',
  cyan: 'bg-linear-to-br from-cyan-400 to-blue-600',
  slate: 'bg-linear-to-br from-zinc-400 to-zinc-700',
  purple: 'bg-linear-to-br from-violet-500 to-fuchsia-500',
  pink: 'bg-linear-to-br from-pink-500 to-rose-500',
  teal: 'bg-linear-to-br from-teal-400 to-emerald-600',
  indigo: 'bg-linear-to-br from-indigo-500 to-cyan-500',
};

const STATUS_DOT_MAP = {
  online: 'bg-emerald-500',
  idle: 'bg-amber-500',
  busy: 'bg-red-500',
  offline: 'bg-zinc-500',
};

const RADIUS_MAP = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-2xl',
  full: 'rounded-full',
};

const COLOR_MAP = {
  primary: {
    solid: 'bg-primary text-white',
    soft: 'bg-primary/15 border border-primary/25 text-primary',
    outline: 'border border-primary/40 text-primary',
    border: 'border-primary',
  },
  emerald: {
    solid: 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950',
    soft: 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400',
    outline: 'border border-emerald-500/35 text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-500/60',
  },
  rose: {
    solid: 'bg-rose-600 text-white',
    soft: 'bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400',
    outline: 'border border-rose-500/35 text-rose-600 dark:text-rose-400',
    border: 'border-rose-500/60',
  },
  amber: {
    solid: 'bg-amber-600 text-white',
    soft: 'bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400',
    outline: 'border border-amber-500/35 text-amber-700 dark:text-amber-400',
    border: 'border-amber-500/60',
  },
  cyan: {
    solid: 'bg-cyan-700 text-white',
    soft: 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-400',
    outline: 'border border-cyan-500/35 text-cyan-700 dark:text-cyan-400',
    border: 'border-cyan-500/60',
  },
  slate: {
    solid: 'bg-zinc-700 text-white dark:bg-zinc-800 dark:text-zinc-100',
    soft: 'bg-zinc-100 dark:bg-white/10 border border-zinc-950/10 dark:border-white/10 text-zinc-700 dark:text-zinc-200',
    outline: 'border border-zinc-950/15 dark:border-white/15 text-zinc-700 dark:text-zinc-300',
    border: 'border-zinc-500/60',
  },
  purple: {
    solid: 'bg-violet-600 text-white',
    soft: 'bg-violet-500/10 border border-violet-500/20 text-violet-700 dark:text-violet-400',
    outline: 'border border-violet-500/35 text-violet-700 dark:text-violet-400',
    border: 'border-violet-500/60',
  },
  pink: {
    solid: 'bg-pink-600 text-white',
    soft: 'bg-pink-500/10 border border-pink-500/20 text-pink-700 dark:text-pink-400',
    outline: 'border border-pink-500/35 text-pink-700 dark:text-pink-400',
    border: 'border-pink-500/60',
  },
  teal: {
    solid: 'bg-teal-700 text-white',
    soft: 'bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-teal-400',
    outline: 'border border-teal-500/35 text-teal-700 dark:text-teal-400',
    border: 'border-teal-500/60',
  },
  indigo: {
    solid: 'bg-indigo-600 text-white',
    soft: 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-400',
    outline: 'border border-indigo-500/35 text-indigo-700 dark:text-indigo-400',
    border: 'border-indigo-500/60',
  },
};

const getInitial = (name, letter) => {
  if (letter) return String(letter).slice(0, 2).toUpperCase();
  if (!name) return 'A';
  return String(name).trim().charAt(0).toUpperCase();
};

const Avatar = ({
  src,
  alt = '',
  name,
  type,
  icon,
  letter,
  size = 'md',
  rounded = 'full',
  variant = 'solid',
  color = 'primary',
  bordered = false,
  className = '',
  status,
  ring = 'none',
  elevated = false,
}) => {
  const sizeCls = SIZE_MAP[size] || SIZE_MAP.md;
  const statusSizeCls = STATUS_SIZE_MAP[size] || STATUS_SIZE_MAP.md;
  const radCls = RADIUS_MAP[rounded] || RADIUS_MAP.full;
  const c = COLOR_MAP[color] || COLOR_MAP.slate;

  let mode = type;
  if (!mode) {
    mode = src ? 'image' : icon ? 'icon' : 'letter';
  }

  const surface =
    mode === 'image'
      ? ''
      : variant === 'outline'
        ? c.outline
        : variant === 'soft'
          ? c.soft
          : c.solid;

  const borderCls = bordered ? `border-2 ${c.border}` : '';

  const core = (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${sizeCls} ${radCls} ${surface} ${borderCls} ${
        elevated ? 'shadow-lg shadow-black/25' : ''
      } ${className}`}
      aria-label={name || alt}
    >
      {mode === 'image' ? (
        <img src={src} alt={alt || name || ''} className={`h-full w-full object-cover ${radCls}`} />
      ) : mode === 'icon' ? (
        <span className={`flex items-center justify-center ${radCls} h-full w-full`}>
          {icon || <User size={16} strokeWidth={1.5} />}
        </span>
      ) : (
        <span className="font-medium select-none">{getInitial(name, letter)}</span>
      )}

      {!!status && (
        <span
          className={`absolute bottom-0 end-0 ${statusSizeCls} rounded-full ring-2 ring-white dark:ring-zinc-950 ${
            STATUS_DOT_MAP[status] || ''
          }`}
        />
      )}
    </div>
  );

  if (ring === 'solid') {
    const ringCls = RING_SOLID_MAP[color] || RING_SOLID_MAP.slate;
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${radCls} ${ringCls} p-0.5`}>
        {core}
      </span>
    );
  }

  if (ring === 'gradient') {
    const grad = RING_GRADIENT_MAP[color] || RING_GRADIENT_MAP.indigo;
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${radCls} p-0.5 ${grad}`}>
        <span className={`inline-flex bg-white dark:bg-zinc-950 ${radCls} p-0.5`}>{core}</span>
      </span>
    );
  }

  return core;
};

Avatar.Group = ({ children, max = 5, size = 'md', overlap = '-ms-3' }) => {
  const all = React.Children.toArray(children);
  const visible = all.slice(0, max);
  const extra = all.length - visible.length;

  return (
    <div className="flex items-center">
      {visible.map((child, i) => {
        const cloned = React.isValidElement(child)
          ? React.cloneElement(child, {
              size: child.props.size || size,
              className: `ring-2 ring-white dark:ring-zinc-950 ${child.props.className || ''}`.trim(),
            })
          : child;
        return (
          <div key={i} className={`${i > 0 ? overlap : ''} inline-flex`}>
            {cloned}
          </div>
        );
      })}

      {extra > 0 && (
        <div className={`${overlap} inline-flex`}>
          <Avatar
            type="letter"
            letter={`+${extra}`}
            size={size}
            variant="soft"
            color="slate"
            className="ring-2 ring-white dark:ring-zinc-950"
          />
        </div>
      )}
    </div>
  );
};

export default Avatar;
