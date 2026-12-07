import { useTheme } from '../context/themecontext';
import logoDark from '../../assets/logo/logo-dark.png';
import logoLight from '../../assets/logo/logo-light.png';
import logoSm from '../../assets/logo/logo-sm.png';

/**
 * Brand wordmark & compact icon backed by src/assets/logo PNG assets,
 * automatically switching between light and dark artwork.
 */
const BrandLogo = ({ compact = false, size = 'md', subtitle }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const compactCls = size === 'lg' ? 'h-12 w-12' : 'h-8 w-8';
  const fullCls = size === 'lg' ? 'h-11 w-auto' : 'h-8 w-auto';

  return (
    <span className={`inline-flex flex-col ${subtitle ? 'items-start' : 'items-center'} select-none shrink-0`}>
      {compact ? (
        <img
          src={logoSm}
          alt="Helios"
          className={`${compactCls} object-contain`}
        />
      ) : (
        <img
          src={isDark ? logoLight : logoDark}
          alt="Helios"
          className={`${fullCls} object-contain`}
        />
      )}
      {!compact && subtitle && (
        <span className="mt-1 text-xs font-mono tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
          {subtitle}
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
