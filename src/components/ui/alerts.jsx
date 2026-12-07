import React from 'react';
import { Info, CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';
import Button from './buttons';

const COLOR_MAP = {
  primary: {
    solid: 'bg-primary text-white',
    outline: 'text-primary border border-primary/35 bg-transparent',
    soft: 'bg-primary/10 text-primary border border-primary/25',
    link: 'text-primary underline decoration-primary/60 hover:decoration-primary',
    linkOutline: 'text-primary underline decoration-primary/60 hover:decoration-primary',
    icon: 'text-primary',
  },
  secondary: {
    solid: 'bg-zinc-900 text-white dark:bg-white/15 dark:text-zinc-100 border border-white/10',
    outline: 'border border-zinc-950/15 dark:border-white/15 text-zinc-700 dark:text-zinc-200',
    soft: 'bg-zinc-950/5 dark:bg-white/5 text-zinc-700 dark:text-zinc-200 border border-zinc-950/10 dark:border-white/10',
    link: 'text-zinc-700 dark:text-zinc-200 underline',
    linkOutline: 'text-zinc-700 dark:text-zinc-200 underline',
    icon: 'text-zinc-600 dark:text-zinc-300',
  },
  success: {
    solid: 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950',
    outline: 'border border-emerald-600/35 text-emerald-700 dark:text-emerald-400',
    soft: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25',
    link: 'text-emerald-700 dark:text-emerald-400 underline',
    linkOutline: 'text-emerald-700 dark:text-emerald-400 underline',
    icon: 'text-emerald-700 dark:text-emerald-400',
  },
  danger: {
    solid: 'bg-red-600 text-white',
    outline: 'border border-red-600/35 text-red-600 dark:text-red-400',
    soft: 'bg-red-500/10 text-red-600 dark:text-red-300 border border-red-500/25',
    link: 'text-red-600 dark:text-red-400 underline',
    linkOutline: 'text-red-600 dark:text-red-400 underline',
    icon: 'text-red-600 dark:text-red-400',
  },
  warning: {
    solid: 'bg-amber-600 text-white',
    outline: 'border border-amber-500/35 text-amber-700 dark:text-amber-400',
    soft: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25',
    link: 'text-amber-700 dark:text-amber-400 underline',
    linkOutline: 'text-amber-700 dark:text-amber-400 underline',
    icon: 'text-amber-700 dark:text-amber-400',
  },
  info: {
    solid: 'bg-cyan-700 text-white',
    outline: 'border border-cyan-500/35 text-cyan-700 dark:text-cyan-400',
    soft: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25',
    link: 'text-cyan-700 dark:text-cyan-400 underline',
    linkOutline: 'text-cyan-700 dark:text-cyan-400 underline',
    icon: 'text-cyan-700 dark:text-cyan-400',
  },
  purple: {
    solid: 'bg-violet-600 text-white',
    outline: 'border border-violet-500/35 text-violet-700 dark:text-violet-400',
    soft: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/25',
    link: 'text-violet-700 dark:text-violet-400 underline',
    linkOutline: 'text-violet-700 dark:text-violet-400 underline',
    icon: 'text-violet-700 dark:text-violet-400',
  },
  pink: {
    solid: 'bg-pink-600 text-white',
    outline: 'border border-pink-500/35 text-pink-700 dark:text-pink-400',
    soft: 'bg-pink-500/10 text-pink-700 dark:text-pink-300 border border-pink-500/25',
    link: 'text-pink-700 dark:text-pink-400 underline',
    linkOutline: 'text-pink-700 dark:text-pink-400 underline',
    icon: 'text-pink-700 dark:text-pink-400',
  },
  teal: {
    solid: 'bg-teal-700 text-white',
    outline: 'border border-teal-500/35 text-teal-700 dark:text-teal-400',
    soft: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/25',
    link: 'text-teal-700 dark:text-teal-400 underline',
    linkOutline: 'text-teal-700 dark:text-teal-400 underline',
    icon: 'text-teal-700 dark:text-teal-400',
  },
  indigo: {
    solid: 'bg-indigo-600 text-white',
    outline: 'border border-indigo-500/35 text-indigo-700 dark:text-indigo-400',
    soft: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25',
    link: 'text-indigo-700 dark:text-indigo-400 underline',
    linkOutline: 'text-indigo-700 dark:text-indigo-400 underline',
    icon: 'text-indigo-700 dark:text-indigo-400',
  },
};

const Default_Icon = {
  success: <CheckCircle2 size={18} strokeWidth={1.5} />,
  info: <Info size={18} strokeWidth={1.5} />,
  warning: <AlertTriangle size={18} strokeWidth={1.5} />,
  danger: <XCircle size={18} strokeWidth={1.5} />,
};

const VARIANT_ALIASES = {
  softIcon: 'soft',
  softContent: 'soft',
  outlineIcon: 'outline',
  outlineContent: 'outline',
};

const Alerts = ({
  variant = 'solid',
  color = 'primary',
  title,
  description,
  children,
  withIcon = false,
  icon,
  onClose,
  className = '',
}) => {
  const c = COLOR_MAP[color] || COLOR_MAP.primary;
  const resolvedVariant = VARIANT_ALIASES[variant] || variant;
  const showIcon = withIcon || variant === 'softIcon' || variant === 'outlineIcon';
  const base = 'rounded-xl px-4 py-3.5 text-sm flex items-start gap-3 text-start backdrop-blur-md';
  const style = c[resolvedVariant] ?? c.solid;
  const isSolid = resolvedVariant === 'solid';
  const body = children ?? description;

  const IconWrap = ({ children: iconEl }) => (
    <span className={`shrink-0 mt-0.5 ${isSolid ? 'text-current' : c.icon}`}>{iconEl}</span>
  );

  return (
    <div className={`${base} ${style} ${className}`}>
      {showIcon && (
        <IconWrap>
          {icon ||
            (color === 'success'
              ? Default_Icon.success
              : color === 'warning'
                ? Default_Icon.warning
                : color === 'danger'
                  ? Default_Icon.danger
                  : Default_Icon.info)}
        </IconWrap>
      )}
      <div className="flex-1 min-w-0">
        {title && <div className="font-medium mb-0.5">{title}</div>}
        {body && <div className="leading-relaxed opacity-90">{body}</div>}
      </div>
      {onClose && (
        <Button
          iconOnly
          leftIcon={<X size={15} strokeWidth={1.5} />}
          variant="ghost"
          size="xs"
          onClick={onClose}
          aria-label="Dismiss"
          className={isSolid ? 'text-current hover:bg-white/15' : 'text-current hover:bg-zinc-950/10 dark:hover:bg-white/10'}
        />
      )}
    </div>
  );
};

export default Alerts;
