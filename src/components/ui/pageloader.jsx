import { motion } from 'framer-motion';
import { useTheme } from '../context/themecontext';
import BrandLogo from './brandlogo';
import Spinner from './spinner';

/**
 * Frameless, editorial first-load splash screen synced with the active primary accent.
 */
export const SplashLoader = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading workspace"
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden px-6 ${
        isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-50 text-zinc-900'
      }`}
    >
      {/* Subtle focused primary aurora behind emblem */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className={`h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-radial blur-3xl ${
            isDark
              ? 'from-primary-500/25 via-primary-700/10 to-transparent'
              : 'from-primary-400/25 via-primary-200/15 to-transparent'
          }`}
        />
      </motion.div>

      {/* Centerpiece: Clean wordmark + GPU hairline loader */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <BrandLogo size="lg" />
          <p className="text-xs font-mono tracking-widest uppercase text-zinc-500 dark:text-zinc-400">
            Workspace &amp; Portfolio OS
          </p>
        </motion.div>

        {/* Sleek 2px hairline progress sweep */}
        <div
          className={`relative h-0.5 w-48 sm:w-56 overflow-hidden rounded-full ${
            isDark ? 'bg-white/10' : 'bg-zinc-900/10'
          }`}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left rounded-full bg-linear-to-r from-primary-400 via-primary to-primary-300"
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Lightweight centered spinner for lazy dashboard route transitions.
 */
export const RouteSpinner = () => (
  <div className="min-h-64 w-full flex items-center justify-center p-10">
    <Spinner type="dual-ring" color="primary" size="md" showLabel label="Loading" />
  </div>
);

export default SplashLoader;
