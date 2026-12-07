import { Search, X } from 'lucide-react';
import { useTheme } from '../context/themecontext';

/**
 * Unified frosted pill search input with leading Search icon and optional clear trigger.
 */
const SearchInput = ({
  value,
  onChange,
  placeholder = 'Search',
  ariaLabel,
  className = 'w-full sm:w-64',
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex h-9 min-w-0 items-center gap-2 rounded-full border px-3.5 transition-colors duration-150 ${
        isDark
          ? 'border-white/10 bg-white/5 focus-within:border-primary/50'
          : 'border-zinc-200/90 bg-white/75 focus-within:border-primary/60'
      } ${className}`}
    >
      <Search size={14} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel || placeholder}
        className="w-full bg-transparent text-xs outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
        >
          <X size={13} strokeWidth={1.75} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
