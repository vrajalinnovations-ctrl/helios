import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Home, LifeBuoy } from 'lucide-react';
import { useTheme } from '../../context/themecontext';
import Badges from '../../ui/badges';
import Button from '../../ui/buttons';
import Card from '../../ui/card';
import InnerCard from '../../ui/innercard';

const Error404 = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const { pathname } = useLocation();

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

      <div className="relative z-10 w-full max-w-xl">
        <Card padding="p-6 sm:p-8" topAccent="bg-primary">
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3">
              <Badges
                color="primary"
                variant="soft"
                size="sm"
                rounded="pill"
                leftIcon={<Compass size={13} strokeWidth={1.5} />}
              >
                Error 404 · Not found
              </Badges>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} strokeWidth={1.5} />
                Go back
              </button>
            </div>

            <div className="space-y-2">
              <div className="text-6xl sm:text-7xl font-mono font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100 leading-none">
                404
              </div>
              <h1 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100 pt-1">
                Page not found
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                The route you requested does not exist or has moved to another workspace path.
              </p>
            </div>

            <InnerCard variant="flat" padding="p-4" className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-zinc-500 dark:text-zinc-400">Requested path</span>
                <span className="font-mono text-zinc-900 dark:text-zinc-100 truncate max-w-64">{pathname}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-zinc-500 dark:text-zinc-400">Resolution</span>
                <span className="font-mono text-primary">Return to overview</span>
              </div>
            </InnerCard>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button
                intent="primary"
                variant="solid"
                size="md"
                rounded="full"
                fullWidth
                leftIcon={<Home size={16} strokeWidth={1.5} />}
                onClick={() => navigate('/')}
              >
                Back to overview
              </Button>
              <Button
                intent="neutral"
                variant="outline"
                size="md"
                rounded="full"
                fullWidth
                leftIcon={<ArrowLeft size={16} strokeWidth={1.5} />}
                onClick={() => navigate(-1)}
              >
                Previous page
              </Button>
            </div>

            <div className="pt-4 border-t border-zinc-950/10 dark:border-white/10 flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-500 dark:text-zinc-400">
              <Link to="/" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                Overview
              </Link>
              <Link to="/analytics" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                Analytics
              </Link>
              <Link to="/service-status" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                Service status
              </Link>
              <Link to="/support-ticket" className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                <LifeBuoy size={13} strokeWidth={1.5} />
                Support
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Error404;
