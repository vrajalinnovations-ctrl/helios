import React from 'react';

const palette = {
  primary: {
    solid: 'bg-primary text-white',
    outline: 'border border-primary/40 text-primary',
    soft: 'bg-primary/10 text-primary border border-primary/25',
    dot: 'bg-primary',
  },
  secondary: {
    solid: 'bg-zinc-700 text-white',
    outline: 'border border-zinc-950/15 dark:border-white/15 text-zinc-600 dark:text-zinc-300',
    soft: 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-950/10 dark:border-white/10',
    dot: 'bg-zinc-500',
  },
  success: {
    solid: 'bg-emerald-700 text-white dark:bg-emerald-400 dark:text-zinc-950',
    outline: 'border border-emerald-600/30 text-emerald-700 dark:text-emerald-400',
    soft: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20',
    dot: 'bg-emerald-500',
  },
  danger: {
    solid: 'bg-red-600 text-white',
    outline: 'border border-red-600/30 text-red-600 dark:text-red-400',
    soft: 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20',
    dot: 'bg-red-500',
  },
  warning: {
    solid: 'bg-amber-600 text-white',
    outline: 'border border-amber-500/30 text-amber-700 dark:text-amber-400',
    soft: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20',
    dot: 'bg-amber-500',
  },
  info: {
    solid: 'bg-cyan-700 text-white',
    outline: 'border border-cyan-500/30 text-cyan-700 dark:text-cyan-400',
    soft: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20',
    dot: 'bg-cyan-500',
  },
  purple: {
    solid: 'bg-violet-600 text-white',
    outline: 'border border-violet-500/30 text-violet-700 dark:text-violet-400',
    soft: 'bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-500/20',
    dot: 'bg-violet-500',
  },
  pink: {
    solid: 'bg-pink-600 text-white',
    outline: 'border border-pink-500/30 text-pink-700 dark:text-pink-400',
    soft: 'bg-pink-500/10 text-pink-700 dark:text-pink-400 border border-pink-500/20',
    dot: 'bg-pink-500',
  },
  teal: {
    solid: 'bg-teal-700 text-white',
    outline: 'border border-teal-500/30 text-teal-700 dark:text-teal-400',
    soft: 'bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20',
    dot: 'bg-teal-500',
  },
  indigo: {
    solid: 'bg-indigo-600 text-white',
    outline: 'border border-indigo-500/30 text-indigo-700 dark:text-indigo-400',
    soft: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20',
    dot: 'bg-indigo-500',
  },
};

const sizeMap = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-2.5 py-0.5',
  lg: 'text-sm px-3 py-1',
};

const iconSizeMap = {
  sm: 'w-3 h-3',
  md: 'w-3.5 h-3.5',
  lg: 'w-4 h-4',
};

const onlyIconSizeMap = {
  sm: 'w-5 h-5 p-1',
  md: 'w-6 h-6 p-1.5',
  lg: 'w-7 h-7 p-1.5',
};

const radiusMap = {
  default: 'rounded-md',
  pill: 'rounded-full',
};

const Badges = ({
  children,
  variant = 'solid',
  color = 'secondary',
  rounded = 'default',
  size = 'md',
  dot = false,
  leftIcon,
  rightIcon,
  onlyIcon = false,
  className = '',
}) => {
  const pal = palette[color] || palette.secondary;
  const base = dot ? pal.dot : pal[variant] || pal.solid;
  const sz = sizeMap[size] || sizeMap.md;
  const iconSz = iconSizeMap[size] || iconSizeMap.md;
  const onlyIconSz = onlyIconSizeMap[size] || onlyIconSizeMap.md;
  const rd = radiusMap[rounded] || radiusMap.default;

  if (dot) {
    return <span className={`inline-block h-2.5 w-2.5 ${pal.dot} ${rd} ${className}`} />;
  }

  if (onlyIcon && (leftIcon || rightIcon)) {
    const icon = leftIcon || rightIcon;
    return (
      <span className={`inline-flex items-center justify-center ${onlyIconSz} ${rd} ${base} ${className}`}>
        {React.cloneElement(icon, { className: `${iconSz} ${icon.props.className || ''}` })}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center font-medium ${sz} ${rd} ${base} ${className}`}>
      {leftIcon && (
        <span className="me-1.5">
          {React.cloneElement(leftIcon, { className: `${iconSz} ${leftIcon.props.className || ''}` })}
        </span>
      )}
      {children}
      {rightIcon && (
        <span className="ms-1.5">
          {React.cloneElement(rightIcon, { className: `${iconSz} ${rightIcon.props.className || ''}` })}
        </span>
      )}
    </span>
  );
};

Badges.Positioned = ({ children, content, position = 'top-right', ...badgeProps }) => {
  const posMap = {
    'top-right': 'top-0 end-0 ltr:translate-x-1/3 rtl:-translate-x-1/3 -translate-y-1/3',
    'top-left': 'top-0 start-0 ltr:-translate-x-1/3 rtl:translate-x-1/3 -translate-y-1/3',
    'bottom-right': 'bottom-0 end-0 ltr:translate-x-1/3 rtl:-translate-x-1/3 translate-y-1/3',
    'bottom-left': 'bottom-0 start-0 ltr:-translate-x-1/3 rtl:translate-x-1/3 translate-y-1/3',
  };
  const pos = posMap[position] || posMap['top-right'];
  return (
    <div className="relative inline-flex">
      {children}
      <span className={`absolute ${pos}`}>
        {typeof content === 'string' || typeof content === 'number'
          ? <Badges {...badgeProps}>{content}</Badges>
          : content}
      </span>
    </div>
  );
};

export default Badges;
