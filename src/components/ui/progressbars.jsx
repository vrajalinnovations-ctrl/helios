import React from 'react';

const colorTokens = {
  primary: { track: 'bg-primary/15', bar: 'bg-primary', text: 'text-primary' },
  secondary: { track: 'bg-zinc-200 dark:bg-white/10', bar: 'bg-zinc-700 dark:bg-zinc-300', text: 'text-zinc-600 dark:text-zinc-300' },
  success: { track: 'bg-emerald-500/15', bar: 'bg-emerald-600 dark:bg-emerald-400', text: 'text-emerald-700 dark:text-emerald-400' },
  danger: { track: 'bg-red-500/15', bar: 'bg-red-600 dark:bg-red-500', text: 'text-red-600 dark:text-red-400' },
  warning: { track: 'bg-amber-500/15', bar: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  info: { track: 'bg-cyan-500/15', bar: 'bg-cyan-600 dark:bg-cyan-400', text: 'text-cyan-700 dark:text-cyan-400' },
  purple: { track: 'bg-violet-500/15', bar: 'bg-violet-600 dark:bg-violet-500', text: 'text-violet-700 dark:text-violet-400' },
  pink: { track: 'bg-pink-500/15', bar: 'bg-pink-600 dark:bg-pink-500', text: 'text-pink-700 dark:text-pink-400' },
  teal: { track: 'bg-teal-500/15', bar: 'bg-teal-600 dark:bg-teal-400', text: 'text-teal-700 dark:text-teal-400' },
  indigo: { track: 'bg-indigo-500/15', bar: 'bg-indigo-600 dark:bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
};

const sizeMap = {
  sm: { h: 'h-2', insideH: 'h-4', radius: 10, stroke: 4, font: 'text-xs' },
  md: { h: 'h-3', insideH: 'h-5', radius: 14, stroke: 5, font: 'text-xs' },
  lg: { h: 'h-4', insideH: 'h-5', radius: 18, stroke: 6, font: 'text-xs' },
};

const gradientBar = (color) => {
  const map = {
    primary: 'from-primary to-violet-500',
    secondary: 'from-zinc-500 to-zinc-700',
    success: 'from-emerald-500 to-teal-500',
    danger: 'from-red-500 to-rose-600',
    warning: 'from-amber-400 to-orange-500',
    info: 'from-cyan-500 to-sky-600',
    purple: 'from-violet-500 to-fuchsia-500',
    pink: 'from-pink-500 to-rose-500',
    teal: 'from-teal-500 to-emerald-500',
    indigo: 'from-indigo-500 to-violet-500',
  };
  return `bg-linear-to-r ${map[color] || map.secondary}`;
};

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const IndeterminateStyles = () => (
  <style>{`
    @keyframes progress-indeterminate { 0% { background-position: 0% 0; } 100% { background-position: 200% 0; } }
    @keyframes bar-slide { 0% { transform: translateX(-60%); } 100% { transform: translateX(350%); } }
  `}</style>
);

const STRIPE_IMAGE =
  'linear-gradient(45deg,rgba(255,255,255,.22) 25%,transparent 25%,transparent 50%,rgba(255,255,255,.22) 50%,rgba(255,255,255,.22) 75%,transparent 75%,transparent)';

const Progress = ({
  value = 40,
  max = 100,
  color = 'secondary',
  variant = 'solid',
  size = 'md',
  rounded = 'default',
  showLabel = false,
  indeterminate = false,
  buffer = undefined,
  type = 'linear',
  className = '',
  label = undefined,
  labelPosition = 'outside',
  animateStripes = true,
  segments,
  steps,
  currentStep,
}) => {
  const tok = colorTokens[color] || colorTokens.secondary;
  const sz = sizeMap[size] || sizeMap.md;
  const pct = clamp((value / max) * 100, 0, 100);
  const pctBuf = buffer !== undefined ? clamp((buffer / max) * 100, 0, 100) : undefined;
  const isPrimary = color === 'primary';
  const primaryStyles = {
    track: { backgroundColor: 'rgba(var(--primary-rgb), 0.16)' },
    bar: { backgroundColor: 'var(--primary-color)' },
    text: { color: 'var(--primary-color)' },
    gradient: {
      background:
        'linear-gradient(to right, var(--primary-color), color-mix(in srgb, var(--primary-color) 70%, #ec4899))',
    },
  };

  if (type === 'circular') {
    const radius = sz.radius;
    const stroke = sz.stroke;
    const sizePx = (radius + stroke) * 2;
    const circumference = 2 * Math.PI * radius;
    const dash = indeterminate ? circumference * 0.3 : (pct / 100) * circumference;
    const gap = circumference - dash;
    return (
      <div className={`inline-flex items-center gap-2.5 ${className}`}>
        <svg width={sizePx} height={sizePx} viewBox={`0 0 ${sizePx} ${sizePx}`} className="block shrink-0">
          <circle
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            className="text-zinc-200 dark:text-white/10"
            fill="transparent"
            strokeWidth={stroke}
            stroke="currentColor"
          />
          <circle
            cx={sizePx / 2}
            cy={sizePx / 2}
            r={radius}
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            className={isPrimary ? '' : tok.text}
            stroke="currentColor"
            strokeDasharray={`${dash} ${gap}`}
            transform={`rotate(-90 ${sizePx / 2} ${sizePx / 2})`}
            style={isPrimary ? primaryStyles.text : undefined}
          />
        </svg>
        {showLabel && (
          <span
            className={`${sz.font} font-mono tabular-nums ${isPrimary ? '' : tok.text}`}
            style={isPrimary ? primaryStyles.text : undefined}
          >
            {label ?? `${Math.round(pct)}%`}
          </span>
        )}
      </div>
    );
  }

  const radiusCls = rounded === 'pill' ? 'rounded-full' : 'rounded-md';
  const trackHeight = showLabel && labelPosition === 'inside' && !indeterminate ? sz.insideH : sz.h;
  const barBase = `h-full ${radiusCls} transition-all duration-200`;
  let barCls = isPrimary ? '' : tok.bar;
  let barStyle = isPrimary ? { ...primaryStyles.bar } : {};

  if (variant === 'soft') {
    barCls = isPrimary ? '' : `${tok.bar} opacity-75`;
    barStyle = isPrimary ? { ...primaryStyles.bar, opacity: 0.75 } : {};
  } else if (variant === 'striped') {
    barCls = isPrimary ? '' : tok.bar;
    barStyle = {
      ...(isPrimary ? primaryStyles.bar : {}),
      backgroundImage: STRIPE_IMAGE,
      backgroundSize: '40px 40px',
      ...(animateStripes ? { animation: 'progress-indeterminate 1.25s linear infinite' } : {}),
    };
  } else if (variant === 'gradient') {
    barCls = isPrimary ? '' : gradientBar(color);
    barStyle = isPrimary ? { background: primaryStyles.gradient.background } : {};
  }

  if (Array.isArray(segments) && segments.length > 0) {
    const sum = segments.reduce((s, seg) => s + (seg.value || 0), 0) || 1;
    return (
      <div className={`w-full ${className}`}>
        <div
          className={`relative w-full ${sz.h} ${radiusCls} ${isPrimary ? '' : tok.track} overflow-hidden flex gap-0.5`}
          style={isPrimary ? primaryStyles.track : undefined}
        >
          {segments.map((seg, i) => {
            const segTok = colorTokens[seg.color] || tok;
            const w = Math.max(0, Math.min(100, (seg.value / sum) * 100));
            const isSegPrimary = seg.color === 'primary';
            return (
              <div
                key={i}
                className={`h-full first:rounded-s-full last:rounded-e-full transition-all duration-200 ${isSegPrimary ? '' : segTok.bar}`}
                style={{ width: `${w}%`, ...(isSegPrimary ? { backgroundColor: 'var(--primary-color)' } : {}) }}
              />
            );
          })}
        </div>
        {showLabel && (
          <div
            className={`mt-1.5 font-mono tabular-nums ${sz.font} ${isPrimary ? '' : tok.text}`}
            style={isPrimary ? primaryStyles.text : undefined}
          >
            {label ?? `${Math.round(pct)}%`}
          </div>
        )}
      </div>
    );
  }

  if (typeof steps === 'number' && steps > 0) {
    const current = clamp(currentStep || 0, 0, steps);
    return (
      <div className={`w-full ${className}`}>
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${steps}, 1fr)` }}>
          {Array.from({ length: steps }).map((_, i) => {
            const filled = i < current;
            return (
              <div
                key={i}
                className={`${sz.h} ${radiusCls} transition-colors duration-200 ${filled ? (isPrimary ? '' : tok.bar) : isPrimary ? '' : tok.track}`}
                style={filled ? (isPrimary ? primaryStyles.bar : undefined) : isPrimary ? primaryStyles.track : undefined}
              />
            );
          })}
        </div>
        {showLabel && (
          <div
            className={`mt-1.5 font-mono tabular-nums ${sz.font} ${isPrimary ? '' : tok.text}`}
            style={isPrimary ? primaryStyles.text : undefined}
          >
            {label ?? `${current}/${steps}`}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <IndeterminateStyles />
      <div
        className={`relative w-full ${trackHeight} ${radiusCls} ${isPrimary ? '' : tok.track} overflow-hidden`}
        style={isPrimary ? primaryStyles.track : undefined}
      >
        {pctBuf !== undefined && (
          <div
            className={`absolute inset-y-0 start-0 h-full ${radiusCls} ${isPrimary ? '' : tok.bar} opacity-30 transition-all duration-200`}
            style={{ width: `${pctBuf}%`, ...(isPrimary ? { backgroundColor: 'var(--primary-color)' } : {}) }}
          />
        )}
        <div
          className={`relative z-10 ${barBase} ${barCls}`}
          style={
            indeterminate
              ? { width: '30%', animation: 'bar-slide 1.2s ease-in-out infinite', ...barStyle }
              : { width: `${pct}%`, ...barStyle }
          }
        />
        {showLabel && labelPosition === 'inside' && !indeterminate && (
          <div className="absolute inset-0 z-20 flex items-center justify-center font-mono text-xs leading-none font-medium tabular-nums text-white drop-shadow-xs">
            {label ?? `${Math.round(pct)}%`}
          </div>
        )}
      </div>
      {showLabel && labelPosition !== 'inside' && (
        <div
          className={`mt-1.5 font-mono tabular-nums ${sz.font} ${isPrimary ? '' : tok.text}`}
          style={isPrimary ? primaryStyles.text : undefined}
        >
          {label ?? `${Math.round(pct)}%`}
        </div>
      )}
    </div>
  );
};

export default Progress;
