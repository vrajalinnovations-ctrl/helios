import React from "react";
import { twMerge } from "tailwind-merge";

const glassNeutral =
  "border-white/80 bg-white/55 text-zinc-900 ring-1 ring-inset ring-white shadow-sm shadow-zinc-900/5 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:ring-white/10 dark:shadow-none";

const glassNeutralHover =
  "hover:bg-white/80 hover:border-white dark:hover:bg-white/10 dark:hover:border-white/20";

const variants = {
  default: { base: glassNeutral, hover: glassNeutralHover },
  glass: { base: glassNeutral, hover: glassNeutralHover },
  flat: {
    base: "border-white/60 bg-white/45 text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100",
    hover: glassNeutralHover,
  },
  ambient: {
    base: "border-purple-200/80 bg-linear-to-br from-purple-50/75 via-white/65 to-fuchsia-50/70 text-zinc-900 ring-1 ring-inset ring-white dark:border-purple-300/20 dark:from-purple-500/15 dark:via-zinc-900/50 dark:to-fuchsia-500/15 dark:text-zinc-100 dark:ring-white/10",
    hover: "hover:border-purple-300 dark:hover:border-purple-300/35",
  },
  gradient: {
    base: "border-purple-200/80 bg-linear-to-br from-purple-50/75 via-white/65 to-fuchsia-50/70 text-zinc-900 ring-1 ring-inset ring-white dark:border-purple-300/20 dark:from-purple-500/15 dark:via-zinc-900/50 dark:to-fuchsia-500/15 dark:text-zinc-100 dark:ring-white/10",
    hover: "hover:border-purple-300 dark:hover:border-purple-300/35",
  },
  elevated: {
    base: "border-white bg-white/75 text-zinc-900 shadow-md shadow-zinc-900/10 ring-1 ring-inset ring-white dark:border-white/15 dark:bg-zinc-900/65 dark:text-zinc-100 dark:ring-white/15 dark:shadow-xl dark:shadow-black/40",
    hover: "hover:bg-white/90 dark:hover:border-white/25",
  },
  bordered: {
    base: "border-zinc-200/80 bg-white/50 text-zinc-900 dark:border-white/15 dark:bg-white/5 dark:text-zinc-100",
    hover: "hover:border-purple-300/60 hover:bg-white/75 dark:hover:border-purple-300/35 dark:hover:bg-white/10",
  },
  glow: {
    base: glassNeutral,
    hover: "hover:border-purple-300/60 dark:hover:border-purple-300/35",
  },
};

const InnerCard = ({
  children,
  variant = "default",
  topAccent = "",
  interactive = true,
  padding = "p-4",
  rounded = "rounded-xl",
  className = "",
  ...props
}) => {
  const style = variants[variant] || variants.default;

  return (
    <div
      className={twMerge(
        "group relative min-w-0 overflow-hidden flex items-center gap-4 border backdrop-blur-xl transition-colors duration-200 ease-out",
        rounded,
        padding,
        style.base,
        interactive && "cursor-pointer",
        interactive && style.hover,
        className
      )}
      {...props}
    >
      {topAccent && (
        <div
          aria-hidden="true"
          className={twMerge("absolute top-0 inset-x-0 z-10 h-0.5", topAccent)}
        />
      )}
      {children}
    </div>
  );
};

export default InnerCard;
