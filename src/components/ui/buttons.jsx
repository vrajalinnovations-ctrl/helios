import React, { forwardRef, memo } from "react";
import { Loader2 } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const variants = {
  buy: {
    solid: "bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300 border border-transparent",
    outline: "text-emerald-700 dark:text-emerald-400 border border-emerald-600/30 hover:bg-emerald-500/10",
    ghost: "text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10",
    soft: "text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/15",
    iconGhost: "text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 rounded-lg",
  },
  sell: {
    solid: "bg-red-600 text-white hover:bg-red-700 border border-transparent",
    outline: "text-red-600 dark:text-red-400 border border-red-600/30 hover:bg-red-500/10",
    ghost: "text-red-600 dark:text-red-400 hover:bg-red-500/10",
    soft: "text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/15",
    iconGhost: "text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded-lg",
  },
  purple: {
    solid: "bg-violet-600 text-white hover:bg-violet-700 border border-transparent",
    outline: "text-violet-700 dark:text-violet-400 border border-violet-500/30 hover:bg-violet-500/10",
    ghost: "text-violet-700 dark:text-violet-400 hover:bg-violet-500/10",
    soft: "text-violet-700 dark:text-violet-400 bg-violet-500/10 border border-violet-500/20 hover:bg-violet-500/15",
    iconGhost: "text-violet-700 dark:text-violet-400 hover:bg-violet-500/10 rounded-lg",
  },
  pink: {
    solid: "bg-pink-600 text-white hover:bg-pink-700 border border-transparent",
    outline: "text-pink-700 dark:text-pink-400 border border-pink-500/30 hover:bg-pink-500/10",
    ghost: "text-pink-700 dark:text-pink-400 hover:bg-pink-500/10",
    soft: "text-pink-700 dark:text-pink-400 bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/15",
    iconGhost: "text-pink-700 dark:text-pink-400 hover:bg-pink-500/10 rounded-lg",
  },
  teal: {
    solid: "bg-teal-700 text-white hover:bg-teal-800 border border-transparent",
    outline: "text-teal-700 dark:text-teal-400 border border-teal-500/30 hover:bg-teal-500/10",
    ghost: "text-teal-700 dark:text-teal-400 hover:bg-teal-500/10",
    soft: "text-teal-700 dark:text-teal-400 bg-teal-500/10 border border-teal-500/20 hover:bg-teal-500/15",
    iconGhost: "text-teal-700 dark:text-teal-400 hover:bg-teal-500/10 rounded-lg",
  },
  indigo: {
    solid: "bg-indigo-600 text-white hover:bg-indigo-700 border border-transparent",
    outline: "text-indigo-700 dark:text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/10",
    ghost: "text-indigo-700 dark:text-indigo-400 hover:bg-indigo-500/10",
    soft: "text-indigo-700 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/15",
    iconGhost: "text-indigo-700 dark:text-indigo-400 hover:bg-indigo-500/10 rounded-lg",
  },
  cyan: {
    solid: "bg-cyan-700 text-white hover:bg-cyan-800 border border-transparent",
    outline: "text-cyan-700 dark:text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10",
    ghost: "text-cyan-700 dark:text-cyan-400 hover:bg-cyan-500/10",
    soft: "text-cyan-700 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/15",
    iconGhost: "text-cyan-700 dark:text-cyan-400 hover:bg-cyan-500/10 rounded-lg",
  },
  primary: {
    solid: "bg-primary text-white hover:bg-primary-600 active:bg-primary-700 border border-transparent",
    outline: "text-primary border border-primary/40 hover:bg-primary/10",
    ghost: "text-primary hover:bg-primary/10",
    soft: "text-primary bg-primary/10 border border-primary/25 hover:bg-primary/15",
    iconGhost: "text-primary hover:bg-primary/10 rounded-lg",
  },
  neutral: {
    solid: "bg-zinc-800 text-white hover:bg-zinc-900 dark:bg-zinc-200 dark:text-zinc-950 dark:hover:bg-white border border-transparent",
    outline: "text-zinc-700 dark:text-zinc-300 border border-zinc-950/15 dark:border-white/15 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800",
    ghost: "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800",
    soft: "text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 border border-zinc-950/10 dark:border-white/10 hover:bg-zinc-200 dark:hover:bg-zinc-700",
    iconGhost: "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg",
  },
  warning: {
    solid: "bg-amber-600 text-white hover:bg-amber-700 border border-transparent",
    outline: "text-amber-700 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500/10",
    ghost: "text-amber-700 dark:text-amber-400 hover:bg-amber-500/10",
    soft: "text-amber-700 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/15",
    iconGhost: "text-amber-700 dark:text-amber-400 hover:bg-amber-500/10 rounded-lg",
  },
  danger: {
    solid: "bg-red-600 text-white hover:bg-red-700 border border-transparent",
    outline: "text-red-600 dark:text-red-400 border border-red-500/30 hover:bg-red-500/10",
    ghost: "text-red-600 dark:text-red-400 hover:bg-red-500/10",
    soft: "text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/15",
    iconGhost: "text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded-lg",
  },
};

const focusRingByIntent = {
  buy: "focus-visible:ring-emerald-600/40",
  sell: "focus-visible:ring-red-600/40",
  purple: "focus-visible:ring-violet-500/40",
  pink: "focus-visible:ring-pink-500/40",
  teal: "focus-visible:ring-teal-500/40",
  indigo: "focus-visible:ring-indigo-500/40",
  cyan: "focus-visible:ring-cyan-500/40",
  primary: "focus-visible:ring-primary/40",
  neutral: "focus-visible:ring-zinc-900/25 dark:focus-visible:ring-white/25",
  warning: "focus-visible:ring-amber-500/40",
  danger: "focus-visible:ring-red-600/40",
};

const colorToIntent = {
  primary: "primary",
  secondary: "neutral",
  success: "buy",
  danger: "danger",
  warning: "warning",
  info: "cyan",
  violet: "purple",
  pink: "pink",
  teal: "teal",
  indigo: "indigo",
  purple: "purple",
  blue: "indigo",
};

const sizes = {
  xs: "h-8 px-3 text-xs",
  sm: "h-9 px-3.5 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
  xl: "h-12 px-6 text-base",
};

const iconOnlySizes = {
  xs: "h-7 w-7 p-0",
  sm: "h-8 w-8 p-0",
  md: "h-9 w-9 p-0",
  lg: "h-10 w-10 p-0",
  xl: "h-11 w-11 p-0",
};

const TradingButton = memo(
  forwardRef(
    (
      {
        onClick,
        children,
        intent = "neutral",
        variant = "solid",
        size = "md",
        fullWidth = false,
        block = false,
        rounded = "lg",
        loading = false,
        disabled = false,
        leftIcon = null,
        rightIcon = null,
        iconOnly = false,
        type = "button",
        className = "",
        gap = "gap-2",
        color,
        justify = false,
        glow = false,
        ...props
      },
      ref
    ) => {
      const isDisabled = disabled || loading;
      const finalIntent = color ? (colorToIntent[color] ?? color) : intent;
      const resolvedVariant = variant === "gradient" ? "solid" : variant;

      const roundedClass =
        rounded === "full"
          ? "rounded-full"
          : rounded === "xl"
            ? "rounded-xl"
            : rounded === "md"
              ? "rounded-md"
              : "rounded-lg";

      const focusRingClass = focusRingByIntent[finalIntent] ?? focusRingByIntent.neutral;

      return (
        <button
          onClick={onClick}
          ref={ref}
          type={type}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          aria-busy={loading}
          className={cn(
            "relative inline-flex items-center gap-2 cursor-pointer",
            justify ? "justify-between" : "justify-center",
            "font-medium select-none transition duration-150 ease-out active:scale-95",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900",
            focusRingClass,
            iconOnly ? (iconOnlySizes[size] ?? iconOnlySizes.md) : (sizes[size] ?? sizes.md),
            (fullWidth || block) && "w-full",
            roundedClass,
            variants[finalIntent]?.[resolvedVariant] ?? variants.neutral.solid,
            isDisabled && "cursor-not-allowed opacity-50 active:scale-100",
            className
          )}
          {...props}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
          ) : (
            <>
              {leftIcon && (
                <span className="flex items-center justify-center shrink-0">
                  {leftIcon}
                </span>
              )}

              {!iconOnly && (
                <span className={cn("inline-flex items-center", gap)}>
                  {children}
                </span>
              )}

              {rightIcon && (
                <span className="flex items-center justify-center shrink-0">
                  {rightIcon}
                </span>
              )}

              {iconOnly && !leftIcon && !rightIcon && children}
            </>
          )}
        </button>
      );
    }
  )
);

TradingButton.displayName = "TradingButton";

export default TradingButton;
