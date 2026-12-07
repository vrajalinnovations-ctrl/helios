import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '../../context/themecontext';
import Badges from '../../ui/badges';
import BrandLogo from '../../ui/brandlogo';
import Card from '../../ui/card';

const AuthShell = ({
  badge,
  title,
  subtitle,
  backTo = '/',
  backLabel = 'Back to overview',
  centered = false,
  children,
  footer,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-10 ${
        isDark
          ? 'bg-zinc-950 bg-linear-to-br from-primary-950/25 via-zinc-950 to-primary-950/15 text-zinc-100'
          : 'bg-slate-50 bg-linear-to-br from-primary-50/50 via-slate-50 to-primary-100/35 text-zinc-900'
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 start-1/3 h-96 w-96 rounded-full bg-radial from-primary-500/20 via-primary-400/10 to-transparent blur-3xl opacity-70" />
        <div className="absolute -bottom-24 end-1/4 h-80 w-80 rounded-full bg-radial from-primary-400/15 via-primary-500/5 to-transparent blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Link to="/" aria-label="Helios home" className="inline-flex items-center">
            <BrandLogo />
          </Link>
        </div>
        <Card padding="p-6 sm:p-8" topAccent="bg-primary" className={centered ? 'text-center' : ''}>
          <div className="space-y-6">
            <div className={`flex items-center ${badge ? 'justify-between' : 'justify-end'} gap-3`}>
              {badge && (
                <Badges color="primary" variant="soft" size="sm" rounded="pill">
                  {badge}
                </Badges>
              )}
              {backTo && (
                <Link
                  to={backTo}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                >
                  <ArrowLeft size={14} strokeWidth={1.5} />
                  {backLabel}
                </Link>
              )}
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{subtitle}</p>
              )}
            </div>

            {children}

            {footer && (
              <div className="pt-4 border-t border-zinc-950/10 dark:border-white/10 text-xs text-zinc-500 dark:text-zinc-400">
                {footer}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AuthShell;
