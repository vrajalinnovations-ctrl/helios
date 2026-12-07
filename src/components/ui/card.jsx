import { twMerge } from "tailwind-merge";
import { useTheme } from "../context/themecontext";

const Card = ({
  children,
  padding = "p-5",
  className = "",
  innerClassName = "",
  topAccent = "",
  interactive = false,
  title,
  subtitle,
  action,
  footer,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const resolvedPadding = padding === false ? "" : padding;
  const hasBgClass = /(^|\s)(bg-|from-|via-|to-)/.test(className);

  const surfaceStyles = hasBgClass
    ? isDark
      ? "border-white/10 text-zinc-100 backdrop-blur-xl"
      : "border-zinc-200/90 text-zinc-900 backdrop-blur-xl"
    : isDark
      ? "bg-zinc-950/60 bg-linear-to-br from-primary-950/40 via-zinc-950/70 to-primary-900/25 backdrop-blur-2xl border-primary-300/20 text-zinc-100 ring-1 ring-inset ring-white/15 shadow-2xl shadow-black/60"
      : "bg-white/70 bg-linear-to-br from-primary-50/80 via-white/80 to-primary-100/60 backdrop-blur-2xl border-primary-200/80 text-zinc-900 ring-1 ring-inset ring-white shadow-xl shadow-primary-950/10";

  const interactiveStyles = interactive
    ? isDark
      ? "hover:bg-zinc-900/75 hover:border-white/25 cursor-pointer"
      : "hover:bg-white/85 hover:border-white hover:shadow-xl cursor-pointer"
    : "";

  return (
    <div
      className={twMerge(
        "relative flex flex-col min-w-0 overflow-hidden rounded-2xl border transition-colors duration-200 ease-out",
        surfaceStyles,
        interactiveStyles,
        className
      )}
    >
      {/* Ambient radial light wash */}
      {!hasBgClass && (
        <div
          aria-hidden="true"
          className={twMerge(
            "pointer-events-none absolute -bottom-16 inset-x-6 h-32 rounded-full bg-radial blur-2xl",
            isDark
              ? "from-primary-400/25 via-primary-500/15 to-transparent"
              : "from-primary-300/30 via-primary-200/15 to-transparent"
          )}
        />
      )}

      {/* Top accent bar or delicate low-contrast glass specular hairline */}
      {topAccent ? (
        <div
          aria-hidden="true"
          className={twMerge("absolute top-0 inset-x-0 z-20 h-0.5", topAccent)}
        />
      ) : (
        !hasBgClass && (
          <div
            aria-hidden="true"
            className={twMerge(
              "pointer-events-none absolute inset-x-6 top-0 z-20 h-px bg-linear-to-r from-transparent to-transparent",
              isDark ? "via-white/20" : "via-white"
            )}
          />
        )
      )}

      {(title || subtitle || action) && (
        <div
          className={twMerge(
            "relative z-10 flex items-start justify-between gap-4 border-b px-5 py-4",
            isDark ? "border-white/10" : "border-zinc-200/80"
          )}
        >
          <div className="min-w-0">
            {title && (
              <h3 className="text-sm font-semibold tracking-tight truncate">{title}</h3>
            )}
            {subtitle && (
              <p
                className={twMerge(
                  "mt-0.5 text-xs",
                  isDark ? "text-zinc-400" : "text-zinc-500"
                )}
              >
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      <div className={twMerge("relative z-10 flex-1", resolvedPadding, innerClassName)}>
        {children}
      </div>

      {footer && (
        <div
          className={twMerge(
            "relative z-10 border-t px-5 py-3 text-xs",
            isDark
              ? "border-white/10 bg-black/25 text-zinc-400"
              : "border-zinc-200/80 bg-white/40 text-zinc-600"
          )}
        >
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
