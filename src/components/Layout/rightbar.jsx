import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Sun,
  Moon,
  PanelLeft,
  Pin,
  ArrowDownWideNarrow,
  Palette,
  Check,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/themecontext';
import { cx } from './stylehelpers';

const PRIMARY_COLORS = [
  { name: 'Purple', hex: '#a855f7', swatch: 'bg-purple-500' },
  { name: 'Fuchsia', hex: '#d946ef', swatch: 'bg-fuchsia-500' },
  { name: 'Violet', hex: '#8b5cf6', swatch: 'bg-violet-500' },
  { name: 'Indigo', hex: '#6366f1', swatch: 'bg-indigo-500' },
  { name: 'Emerald', hex: '#22c55e', swatch: 'bg-emerald-500' },
  { name: 'Teal', hex: '#14b8a6', swatch: 'bg-teal-500' },
  { name: 'Blue', hex: '#3b82f6', swatch: 'bg-blue-500' },
  { name: 'Cyan', hex: '#06b6d4', swatch: 'bg-cyan-500' },
  { name: 'Amber', hex: '#f59e0b', swatch: 'bg-amber-500' },
  { name: 'Red', hex: '#ef4444', swatch: 'bg-red-500' },
  { name: 'Rose', hex: '#f43f5e', swatch: 'bg-rose-500' },
  { name: 'Pink', hex: '#ec4899', swatch: 'bg-pink-500' },
];

const DRAWER_TRANSITION = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

const segmentBtn = (active, isDark) =>
  cx(
    'flex-1 h-8 rounded-full text-xs font-medium cursor-pointer transition-colors duration-150 ease-out flex items-center justify-center gap-1.5',
    active
      ? 'bg-primary text-white shadow-sm shadow-primary/25 ring-1 ring-inset ring-white/25'
      : isDark
        ? 'text-zinc-400 hover:text-zinc-100'
        : 'text-zinc-600 hover:text-zinc-900'
  );

const RightBar = ({ settingsOpen, setSettingsOpen, navbarSticky, setNavbarSticky }) => {
  const { theme, direction, toggleTheme, toggleDirection, changePrimaryColor, primaryColor } = useTheme();
  const isDark = theme === 'dark';
  const offscreenX = direction === 'ltr' ? '100%' : '-100%';

  const activePreset = PRIMARY_COLORS.find((c) => c.hex.toLowerCase() === primaryColor.toLowerCase());

  const sectionCardCls = cx(
    'rounded-2xl border p-4 space-y-3',
    isDark
      ? 'bg-white/5 border-white/10'
      : 'bg-white/60 border-primary-200/70 shadow-xs'
  );

  const trackCls = cx(
    'flex rounded-full p-1 gap-1 border',
    isDark ? 'bg-zinc-950/60 border-white/10' : 'bg-zinc-900/5 border-zinc-200/80'
  );

  const handleReset = () => {
    if (!isDark) toggleTheme();
    if (direction !== 'ltr') toggleDirection();
    setNavbarSticky(true);
    changePrimaryColor('#22c55e');
  };

  return (
    <>
      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            key="rightbar-backdrop"
            onClick={() => setSettingsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-sm z-90"
          />
        )}

        {settingsOpen && (
          <motion.aside
            key="rightbar-drawer"
            initial={{ x: offscreenX }}
            animate={{ x: '0%' }}
            exit={{ x: offscreenX }}
            transition={DRAWER_TRANSITION}
            aria-label="Theme settings"
            data-lenis-prevent
        className={cx(
          'fixed top-0 bottom-0 z-100 h-dvh w-80 sm:w-96 flex flex-col overflow-hidden border-s backdrop-blur-2xl',
          direction === 'ltr' ? 'right-0' : 'left-0',
          isDark
            ? 'bg-zinc-950/85 bg-linear-to-b from-primary-950/40 via-zinc-950/90 to-primary-900/25 text-zinc-100 border-primary-300/20 ring-1 ring-inset ring-white/15 shadow-2xl shadow-black/70'
            : 'bg-white/85 bg-linear-to-b from-primary-50/80 via-white/90 to-primary-100/50 text-zinc-900 border-primary-200/80 ring-1 ring-inset ring-white shadow-2xl shadow-primary-950/15'
        )}
      >
        {/* Subtle ambient radial light inside drawer */}
        <div
          aria-hidden="true"
          className={cx(
            'pointer-events-none absolute -bottom-16 inset-x-8 h-32 rounded-full bg-radial blur-2xl',
            isDark
              ? 'from-primary-400/25 via-primary-500/15 to-transparent'
              : 'from-primary-300/30 via-primary-200/15 to-transparent'
          )}
        />

        {/* Pinned Header */}
        <div
          className={cx(
            'relative z-10 shrink-0 px-5 py-4 border-b flex items-center justify-between gap-3',
            isDark ? 'border-white/10' : 'border-primary-200/70'
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <Sparkles size={16} strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold tracking-tight truncate">Theme customizer</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                Appearance, layout, and accent
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label="Close settings"
            className={cx(
              'w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-150 cursor-pointer shrink-0',
              isDark
                ? 'bg-white/5 border-white/10 text-zinc-400 hover:text-zinc-100 hover:bg-white/10'
                : 'bg-white/80 border-zinc-900/10 text-zinc-500 hover:text-zinc-900 hover:bg-white shadow-xs'
            )}
          >
            <X size={15} strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Body (isolated from Lenis smooth wheel capture) */}
        <div
          data-lenis-prevent
          className="relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 space-y-4"
        >
          {/* Live Accent Summary Pill */}
          <div
            className={cx(
              'rounded-2xl border p-3.5 flex items-center justify-between gap-3',
              isDark
                ? 'bg-primary-950/35 border-primary-300/20'
                : 'bg-primary-50/70 border-primary-200/80'
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-3 h-3 rounded-full bg-primary ring-2 ring-primary/30 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-medium truncate">
                  {activePreset ? activePreset.name : 'Custom accent'}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {isDark ? 'Dark glass' : 'Light glass'} · {direction.toUpperCase()}
                </div>
              </div>
            </div>
            <span className="text-xs font-mono uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 shrink-0">
              {primaryColor}
            </span>
          </div>

          {/* Theme Mode */}
          <div className={sectionCardCls}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                <span className="text-primary">
                  {isDark ? <Moon size={14} strokeWidth={1.5} /> : <Sun size={14} strokeWidth={1.5} />}
                </span>
                <span>Theme mode</span>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 capitalize">{theme}</span>
            </div>
            <div className={trackCls}>
              <button type="button" onClick={() => !isDark && toggleTheme()} className={segmentBtn(isDark, isDark)}>
                <Moon size={13} strokeWidth={1.5} /> Dark
              </button>
              <button type="button" onClick={() => isDark && toggleTheme()} className={segmentBtn(!isDark, isDark)}>
                <Sun size={13} strokeWidth={1.5} /> Light
              </button>
            </div>
          </div>

          {/* Layout Direction & Navbar */}
          <div className={sectionCardCls}>
            <div className="space-y-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-2">
                  <PanelLeft size={14} strokeWidth={1.5} className="text-primary" />
                  <span>Layout direction</span>
                </div>
                <div className={trackCls}>
                  <button
                    type="button"
                    onClick={() => direction !== 'ltr' && toggleDirection()}
                    className={segmentBtn(direction === 'ltr', isDark)}
                  >
                    LTR
                  </button>
                  <button
                    type="button"
                    onClick={() => direction !== 'rtl' && toggleDirection()}
                    className={segmentBtn(direction === 'rtl', isDark)}
                  >
                    RTL
                  </button>
                </div>
              </div>

              <div className={cx('pt-3 border-t', isDark ? 'border-white/10' : 'border-zinc-200/70')}>
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-300 mb-2">
                  <Pin size={14} strokeWidth={1.5} className="text-primary" />
                  <span>Navbar behavior</span>
                </div>
                <div className={trackCls}>
                  <button type="button" onClick={() => setNavbarSticky(true)} className={segmentBtn(navbarSticky, isDark)}>
                    <Pin size={13} strokeWidth={1.5} /> Sticky
                  </button>
                  <button type="button" onClick={() => setNavbarSticky(false)} className={segmentBtn(!navbarSticky, isDark)}>
                    <ArrowDownWideNarrow size={13} strokeWidth={1.5} /> Scrolls
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Color Palette */}
          <div className={sectionCardCls}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                <Palette size={14} strokeWidth={1.5} className="text-primary" />
                <span>Primary color</span>
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">12 presets</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {PRIMARY_COLORS.map((color) => {
                const selected = primaryColor.toLowerCase() === color.hex.toLowerCase();
                return (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => changePrimaryColor(color.hex)}
                    title={color.name}
                    className={cx(
                      'flex flex-col items-center justify-center gap-1.5 py-2.5 px-1.5 rounded-xl border transition-all duration-150 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                      selected
                        ? 'bg-primary/15 border-primary/45 text-primary-700 dark:text-primary-200 ring-1 ring-inset ring-white/20'
                        : isDark
                          ? 'bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10 hover:text-zinc-100'
                          : 'bg-white/80 border-zinc-200/80 text-zinc-600 hover:bg-white hover:text-zinc-900'
                    )}
                  >
                    <span
                      className={cx(
                        'w-6 h-6 rounded-full flex items-center justify-center ring-1 ring-inset ring-white/30 shadow-xs transition-transform duration-150',
                        selected ? 'scale-110' : '',
                        color.swatch
                      )}
                    >
                      {selected && <Check size={12} strokeWidth={2.25} className="text-white" />}
                    </span>
                    <span className="text-xs font-medium leading-tight truncate w-full text-center">
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <label
              className={cx(
                'flex items-center justify-between gap-3 px-3 py-2 rounded-xl border cursor-pointer transition-colors duration-150',
                isDark
                  ? 'bg-zinc-950/60 border-white/10 text-zinc-300 hover:border-white/25'
                  : 'bg-white/80 border-zinc-200/80 text-zinc-700 hover:bg-white'
              )}
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => changePrimaryColor(e.target.value)}
                  aria-label="Custom primary color"
                  className="w-6 h-6 rounded-md border-0 bg-transparent p-0 cursor-pointer"
                />
                <span className="text-xs font-medium">Custom hex</span>
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase">
                {primaryColor}
              </span>
            </label>
          </div>
        </div>

        {/* Pinned Footer */}
        <div
          className={cx(
            'relative z-10 shrink-0 px-5 py-3.5 border-t flex items-center justify-between gap-2.5',
            isDark ? 'border-white/10 bg-zinc-950/60' : 'border-primary-200/70 bg-white/75'
          )}
        >
          <button
            type="button"
            onClick={handleReset}
            className={cx(
              'h-9 px-3.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors',
              isDark
                ? 'border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50'
            )}
          >
            <RotateCcw size={13} strokeWidth={1.5} />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            className="flex-1 h-9 px-4 rounded-full bg-primary text-white text-xs font-medium cursor-pointer hover:opacity-90 transition-opacity shadow-sm shadow-primary/25"
          >
            Done
          </button>
        </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default RightBar;
