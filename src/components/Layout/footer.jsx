import { useTheme } from '../context/themecontext';

const Footer = () => {
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <footer
            className={`sticky bottom-0 z-10 min-h-12 border-t px-6 flex flex-col sm:flex-row items-center justify-between text-xs gap-2 py-2 sm:py-0 backdrop-blur-md transition-colors duration-150 ease-out ${
                isDark
                    ? 'bg-zinc-950/60 bg-linear-to-r from-primary-950/20 via-zinc-950/65 to-primary-950/15 border-primary-300/15 text-zinc-400'
                    : 'bg-white/80 bg-linear-to-r from-primary-50/50 via-white/85 to-primary-50/40 border-primary-200/70 text-zinc-500'
            }`}
        >
            <div className="text-center sm:text-start">
                © {new Date().getFullYear()}{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">Helios</span>
                {' · All rights reserved'}
            </div>
            <div className="flex gap-3 sm:gap-4 items-center">
                <a
                    href="#privacy"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-150 ease-out"
                >
                    Privacy policy
                </a>
                <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                    ·
                </span>
                <a
                    href="#terms"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-150 ease-out"
                >
                    Terms of service
                </a>
                <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                    ·
                </span>
                <a
                    href="#support"
                    className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors duration-150 ease-out"
                >
                    Support
                </a>
            </div>
        </footer>
    );
};

export default Footer;
