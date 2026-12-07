export const cx = (...p) => p.filter(Boolean).join(' ');

const TRANSITION_UI = 'transition-colors duration-150 ease-out';

export const btnNeutral = (theme, extra = '') =>
    cx(
        'w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer active:scale-95 transition duration-150 ease-out focus-visible:outline-none focus-visible:ring-2',
        theme === 'dark'
            ? 'bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/20 focus-visible:ring-white/25'
            : 'bg-white border-zinc-200/90 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 shadow-xs focus-visible:ring-zinc-900/20',
        extra
    );

export const btnPrimary = (theme, extra = '') =>
    cx(
        'w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer active:scale-95 transition duration-150 ease-out focus-visible:outline-none focus-visible:ring-2',
        theme === 'dark'
            ? 'bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/20 focus-visible:ring-primary/40'
            : 'bg-white border-zinc-200/90 text-zinc-600 hover:text-primary-700 hover:bg-zinc-50 shadow-xs focus-visible:ring-primary/40',
        extra
    );

export const sectionHeaderClass = (theme) =>
    theme === 'dark' ? 'text-zinc-500' : 'text-zinc-400';

export const dividerClass = (theme) =>
    theme === 'dark' ? 'bg-white/10' : 'bg-zinc-200/80';

export const navItemClass = (theme, isActive) =>
    cx(
        `relative w-full h-10 px-3.5 rounded-xl flex items-center gap-3 text-sm cursor-pointer border ${TRANSITION_UI}`,
        isActive
            ? theme === 'dark'
                ? 'bg-linear-to-r from-primary-400/25 via-primary-500/10 to-transparent border-primary-300/25 text-white font-medium shadow-xs'
                : 'bg-linear-to-r from-primary-500/15 via-primary-400/5 to-transparent border-primary-300/60 text-zinc-950 font-medium'
            : theme === 'dark'
                ? 'border-transparent font-normal text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                : 'border-transparent font-normal text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80'
    );

export const dropdownBtnClass = (theme, hasActiveChild = false) =>
    cx(
        `relative w-full h-10 px-3.5 rounded-xl flex items-center justify-between text-sm font-normal cursor-pointer border border-transparent ${TRANSITION_UI}`,
        hasActiveChild
            ? theme === 'dark'
                ? 'text-zinc-100 font-medium'
                : 'text-zinc-900 font-medium'
            : theme === 'dark'
                ? 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80'
    );

export const subItemClass = (theme, isActive) =>
    cx(
        'relative h-8 px-3 rounded-lg flex items-center gap-2 text-xs transition-colors duration-150 ease-out',
        isActive
            ? theme === 'dark'
                ? 'text-white font-medium bg-white/5'
                : 'text-zinc-950 font-medium bg-zinc-100'
            : theme === 'dark'
                ? 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80'
    );

export const labelFade = (show) =>
    cx(
        'overflow-hidden whitespace-nowrap transition-opacity duration-200 ease-out',
        show ? 'opacity-100 w-auto' : 'opacity-0 w-0 pointer-events-none'
    );
