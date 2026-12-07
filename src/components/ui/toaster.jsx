import { Toaster, resolveValue, toast } from 'react-hot-toast';
import { Bell, CheckCircle2, Loader2, X, XCircle } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { useTheme } from '../context/themecontext';

const DEFAULT_DURATION = 3500;

const TOAST_VARIANTS = {
  success: {
    label: 'Completed',
    Icon: CheckCircle2,
    spin: false,
    darkBorder: 'border-emerald-500/25',
    lightBorder: 'border-emerald-500/30',
    iconBox:
      'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    labelColor: 'text-emerald-700 dark:text-emerald-400',
    glow: 'from-emerald-500/20 via-emerald-500/5 to-transparent',
    bar: 'bg-linear-to-r from-emerald-500 to-emerald-400',
  },
  error: {
    label: 'Action failed',
    Icon: XCircle,
    spin: false,
    darkBorder: 'border-rose-500/30',
    lightBorder: 'border-rose-500/30',
    iconBox: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25',
    labelColor: 'text-rose-600 dark:text-rose-400',
    glow: 'from-rose-500/20 via-rose-500/5 to-transparent',
    bar: 'bg-linear-to-r from-rose-500 to-rose-400',
  },
  loading: {
    label: 'Processing',
    Icon: Loader2,
    spin: true,
    darkBorder: 'border-primary-400/25',
    lightBorder: 'border-primary-300/60',
    iconBox: 'bg-primary/15 text-primary border-primary/25',
    labelColor: 'text-primary',
    glow: 'from-primary-500/20 via-primary-400/5 to-transparent',
    bar: 'bg-linear-to-r from-primary-500 to-primary-400',
  },
  blank: {
    label: 'Notification',
    Icon: Bell,
    spin: false,
    darkBorder: 'border-white/15',
    lightBorder: 'border-zinc-200/90',
    iconBox:
      'bg-primary/12 text-primary border-primary/20',
    labelColor: 'text-zinc-500 dark:text-zinc-400',
    glow: 'from-primary-500/15 via-primary-400/5 to-transparent',
    bar: 'bg-linear-to-r from-primary-500 to-primary-400',
  },
};

const ToastCard = ({ t, isDark }) => {
  const variant = TOAST_VARIANTS[t.type] || TOAST_VARIANTS.blank;
  const { Icon } = variant;
  const duration = t.duration ?? DEFAULT_DURATION;
  const showProgress = t.type !== 'loading' && Number.isFinite(duration) && duration > 0;
  const resolvedMessage = resolveValue(t.message, t);

  return (
    <div
      role={t.ariaProps?.role || 'status'}
      aria-live={t.ariaProps?.['aria-live'] || 'polite'}
      className={twMerge(
        'pointer-events-auto relative w-full max-w-[390px] sm:min-w-[320px] overflow-hidden rounded-2xl border backdrop-blur-2xl will-change-transform transition-colors duration-200',
        isDark
          ? 'bg-zinc-950/85 bg-linear-to-br from-zinc-900/90 via-zinc-950/90 to-zinc-950/95 text-zinc-100 ring-1 ring-inset ring-white/10 shadow-2xl shadow-black/70'
          : 'bg-white/90 bg-linear-to-br from-white/95 via-white/90 to-zinc-50/85 text-zinc-900 ring-1 ring-inset ring-white shadow-xl shadow-zinc-950/10',
        isDark ? variant.darkBorder : variant.lightBorder,
        t.visible ? 'toast-enter' : 'toast-exit pointer-events-none',
        t.className
      )}
      style={t.style}
    >
      {/* Top specular highlight */}
      <div
        aria-hidden="true"
        className={twMerge(
          'pointer-events-none absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent to-transparent',
          isDark ? 'via-white/25' : 'via-white'
        )}
      />

      {/* Subtle semantic radial glow */}
      <div
        aria-hidden="true"
        className={twMerge(
          'pointer-events-none absolute -top-8 -start-6 h-24 w-32 rounded-full bg-radial blur-2xl',
          variant.glow
        )}
      />

      <div className="relative z-10 flex items-start gap-3 px-3.5 py-3">
        {/* Icon container */}
        <div
          className={twMerge(
            'toast-icon-pop mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border',
            variant.iconBox
          )}
        >
          {t.icon ? (
            <span className="flex items-center justify-center text-sm">{t.icon}</span>
          ) : (
            <Icon
              size={16}
              strokeWidth={1.75}
              className={variant.spin ? 'animate-spin' : undefined}
            />
          )}
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1 py-0.5">
          <div className={twMerge('text-[10px] font-semibold uppercase tracking-[0.08em]', variant.labelColor)}>
            {variant.label}
          </div>
          <div className="mt-0.5 text-[13px] font-medium leading-snug text-zinc-800 dark:text-zinc-100 break-words">
            {resolvedMessage}
          </div>
        </div>

        {/* Dismiss button */}
        <button
          type="button"
          onClick={() => toast.dismiss(t.id)}
          aria-label="Dismiss notification"
          className={twMerge(
            'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
            isDark
              ? 'text-zinc-400 hover:bg-white/10 hover:text-zinc-100'
              : 'text-zinc-400 hover:bg-zinc-950/5 hover:text-zinc-700'
          )}
        >
          <X size={14} strokeWidth={1.75} />
        </button>
      </div>

      {/* Auto-dismiss progress bar */}
      {showProgress && (
        <div className={twMerge('h-[2px] w-full', isDark ? 'bg-white/5' : 'bg-zinc-950/5')}>
          <div
            key={t.id}
            className={twMerge('toast-progress h-full w-full', variant.bar)}
            style={{ animationDuration: `${duration}ms` }}
          />
        </div>
      )}
    </div>
  );
};

/** Global glassmorphic notification stack synced with the active theme. */
const AppToaster = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Toaster
      position="top-center"
      gutter={10}
      containerStyle={{ top: 20, left: 20, right: 20, bottom: 20 }}
      toastOptions={{ duration: DEFAULT_DURATION }}
    >
      {(t) => <ToastCard t={t} isDark={isDark} />}
    </Toaster>
  );
};

export default AppToaster;
