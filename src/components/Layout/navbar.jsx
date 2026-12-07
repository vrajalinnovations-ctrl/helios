import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Menu,
    Bell,
    Mail,
    Sun,
    Moon,
    Settings,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    CreditCard,
    LayoutDashboard,
    LogOut,
    UserRound,
    ShieldAlert,
    Activity,
    UserPlus,
    ArrowUpRight,
    CheckCheck,
    ArrowRight,
    Maximize,
    Minimize,
} from 'lucide-react';
import { useTheme } from '../context/themecontext';
import { cx, btnNeutral, btnPrimary } from './stylehelpers';
import avatarImg from '../../assets/user/avatar-1.jpg';

const INITIAL_NOTIFICATIONS = [
    { id: 1, icon: CreditCard, tone: 'text-emerald-700 bg-emerald-500/15 dark:text-emerald-400 dark:bg-emerald-500/15', title: 'Invoice #8841 settled', desc: 'Northstar Labs renewed Enterprise Annual', time: '2 min ago', unread: true },
    { id: 2, icon: Activity, tone: 'text-zinc-700 bg-zinc-200/70 dark:text-zinc-200 dark:bg-white/10', title: 'Portfolio feed synced', desc: 'EU-West telemetry latency under 24 ms', time: '1 hr ago', unread: true },
    { id: 3, icon: ShieldAlert, tone: 'text-red-600 bg-red-500/15 dark:text-red-400 dark:bg-red-500/15', title: 'Security rule triggered', desc: 'Unrecognized session blocked in audit log', time: '3 hrs ago', unread: true },
    { id: 4, icon: UserPlus, tone: 'text-zinc-700 bg-zinc-200/70 dark:text-zinc-200 dark:bg-white/10', title: 'Workspace verified', desc: 'Kinetix Cloud onboarding approved', time: 'Yesterday', unread: false },
];

const INITIAL_EMAILS = [
    { id: 1, from: 'Maya Lin', subject: 'Q2 billing & portfolio summary', preview: 'Attached the updated MRR & holdings reconciliation sheet', time: '9:42 AM', unread: true },
    { id: 2, from: 'Platform Ops', subject: 'SOC2 verification approved', preview: 'Annual compliance audit package has been signed off', time: '8:15 AM', unread: true },
    { id: 3, from: 'Northstar Labs', subject: 'Added 25 enterprise seats', preview: 'Our engineering org expanded seat capacity for Q3', time: 'Yesterday', unread: true },
    { id: 4, from: 'Aarav Patel', subject: 'EU-Central cluster update', preview: 'Latency dropped by 14ms after edge routing rollout', time: 'Mon', unread: false },
];

const POPOVER_TRANSITION = { duration: 0.16, ease: [0.22, 1, 0.36, 1] };

const Navbar = ({ sidebarOpen, setSidebarOpen, isSidebarExpanded, setMobileSidebar, settingsOpen, setSettingsOpen, sticky = true }) => {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const isDark = theme === 'dark';
    const [openMenu, setOpenMenu] = useState(null);
    const [notifItems, setNotifItems] = useState(INITIAL_NOTIFICATIONS);
    const [emailItems, setEmailItems] = useState(INITIAL_EMAILS);
    const menuRef = useRef(null);
    const searchRef = useRef(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) setOpenMenu(null);
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setOpenMenu(null);
            if (
                e.key === '/' &&
                document.activeElement?.tagName !== 'INPUT' &&
                document.activeElement?.tagName !== 'TEXTAREA'
            ) {
                e.preventDefault();
                searchRef.current?.focus();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const toggleFullscreen = async () => {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            await document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const unreadNotifications = notifItems.filter((n) => n.unread).length;
    const unreadEmails = emailItems.filter((m) => m.unread).length;

    const stickyClass = sticky ? 'sticky top-0 z-30' : 'relative z-30';

    const panelClass = cx(
        'absolute end-0 top-12 z-50 w-80 overflow-hidden rounded-2xl border backdrop-blur-2xl',
        isDark
            ? 'bg-zinc-950/80 bg-linear-to-br from-primary-950/40 via-zinc-950/85 to-primary-900/25 border-primary-300/20 text-zinc-100 ring-1 ring-inset ring-white/15 shadow-2xl shadow-black/70'
            : 'bg-white/85 bg-linear-to-br from-primary-50/80 via-white/90 to-primary-100/50 border-primary-200/80 text-zinc-900 ring-1 ring-inset ring-white shadow-xl shadow-primary-950/10'
    );

    const itemHover = isDark ? 'hover:bg-white/5' : 'hover:bg-zinc-50';
    const borderClass = isDark ? 'border-white/10' : 'border-zinc-200/80';
    const activeTriggerClass = isDark
        ? 'text-white bg-white/15 border-white/25'
        : 'text-primary bg-primary/10 border-primary/25';

    const handleToggle = (menu) => setOpenMenu((prev) => (prev === menu ? null : menu));
    const handleAction = (label) => {
        const paths = {
            'My Profile': '/settings',
            Settings: '/settings',
            Dashboard: '/',
        };
        navigate(paths[label] || '/');
    };

    return (
        <header
            data-lenis-prevent
            className={cx(
                'h-20 px-4 sm:px-6 flex items-center justify-between gap-4 border-b backdrop-blur-2xl',
                stickyClass,
                isDark
                    ? 'bg-zinc-950/65 bg-linear-to-r from-primary-950/35 via-zinc-950/75 to-primary-900/20 border-primary-300/15'
                    : 'bg-white/75 bg-linear-to-r from-primary-50/75 via-white/85 to-primary-100/45 border-primary-200/75'
            )}
        >
            {/* Left: Sidebar Toggle + Welcome Block */}
            <div className="flex items-center gap-3 min-w-0">
                <button
                    type="button"
                    onClick={() => setMobileSidebar(true)}
                    aria-label="Open navigation menu"
                    className={btnNeutral(theme, 'lg:hidden shrink-0')}
                >
                    <Menu size={16} strokeWidth={1.5} />
                </button>
                <button
                    type="button"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    aria-label={isSidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
                    className={btnNeutral(theme, 'hidden lg:flex shrink-0 sidebar-toggle-btn')}
                >
                    {isSidebarExpanded ? (
                        <ChevronLeft size={16} strokeWidth={1.5} />
                    ) : (
                        <ChevronRight size={16} strokeWidth={1.5} />
                    )}
                </button>

                <div className="min-w-0 hidden sm:block">
                    <p className="text-base lg:text-lg font-medium tracking-tight text-zinc-900 dark:text-zinc-100 truncate leading-snug">
                        Welcome, <span className="text-primary-600 dark:text-primary-300">Vraj</span>
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        Here&apos;s your investment &amp; workspace overview
                    </p>
                </div>
            </div>

            {/* Right: Search/Ask Pill + Toolbar Circles + Profile */}
            <div ref={menuRef} className="flex items-center gap-2 min-w-0">
                <div
                    className={cx(
                        'flex h-9 w-36 sm:w-52 md:w-64 lg:w-72 min-w-0 items-center gap-2 rounded-full border px-3.5 transition-colors duration-150 ease-out',
                        isDark
                            ? 'border-white/10 bg-white/5 focus-within:border-white/25 focus-within:bg-white/10'
                            : 'border-zinc-200/90 bg-white focus-within:border-primary/50'
                    )}
                >
                    <Search size={14} strokeWidth={1.5} className="shrink-0 text-zinc-400" />
                    <input
                        ref={searchRef}
                        type="text"
                        placeholder="Ask or search anything"
                        aria-label="Search workspace"
                        className={cx(
                            'w-full bg-transparent text-xs outline-none',
                            isDark
                                ? 'text-zinc-100 placeholder:text-zinc-400'
                                : 'text-zinc-900 placeholder:text-zinc-500'
                        )}
                    />
                    <kbd className="hidden md:inline-flex items-center justify-center rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-100 dark:bg-white/10 px-1.5 py-0.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        /
                    </kbd>
                </div>

                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                    className={btnPrimary(theme, 'hidden md:flex shrink-0')}
                >
                    {isDark ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
                </button>
                <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                    className={btnPrimary(theme, 'hidden xl:flex shrink-0')}
                >
                    {isFullscreen ? (
                        <Minimize size={15} strokeWidth={1.5} />
                    ) : (
                        <Maximize size={15} strokeWidth={1.5} />
                    )}
                </button>

                {/* Notifications */}
                <div className="relative hidden sm:block">
                    <button
                        type="button"
                        onClick={() => handleToggle('bell')}
                        aria-label="Notifications"
                        className={cx(btnPrimary(theme), openMenu === 'bell' && activeTriggerClass)}
                    >
                        <Bell size={15} strokeWidth={1.5} />
                        {unreadNotifications > 0 && (
                            <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-rose-500" />
                        )}
                    </button>
                    <AnimatePresence>
                        {openMenu === 'bell' && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={POPOVER_TRANSITION}
                                className={panelClass}
                            >
                                <div className={cx('flex items-center justify-between px-4 py-3 border-b', borderClass)}>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-sm font-medium">Notifications</h3>
                                        <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {unreadNotifications} new
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setNotifItems((prev) => prev.map((n) => ({ ...n, unread: false })))}
                                        className="flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors duration-150 cursor-pointer"
                                    >
                                        <CheckCheck size={14} strokeWidth={1.5} />
                                        Mark all read
                                    </button>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifItems.map((notif) => (
                                        <button
                                            key={notif.id}
                                            type="button"
                                            className={cx('w-full flex items-start gap-3 px-4 py-3 text-start transition-colors duration-150 cursor-pointer', itemHover)}
                                        >
                                            <div className={cx('shrink-0 w-9 h-9 rounded-xl flex items-center justify-center', notif.tone)}>
                                                <notif.icon size={15} strokeWidth={1.5} />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className={cx('text-xs', notif.unread ? 'font-medium text-zinc-900 dark:text-zinc-100' : 'text-zinc-600 dark:text-zinc-300')}>
                                                    {notif.title}
                                                </p>
                                                <p className="text-xs mt-0.5 text-zinc-500 dark:text-zinc-400">{notif.desc}</p>
                                            </div>
                                            <div className="shrink-0 flex flex-col items-end gap-1.5">
                                                <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                                                    {notif.time}
                                                </span>
                                                {notif.unread && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        handleToggle('bell');
                                        navigate('/security');
                                    }}
                                    className={cx('w-full flex items-center justify-center gap-1.5 py-3 text-xs font-medium border-t text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors duration-150 cursor-pointer', borderClass)}
                                >
                                    View audit logs
                                    <ArrowUpRight size={14} strokeWidth={1.5} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Messages */}
                <div className="relative hidden md:block">
                    <button
                        type="button"
                        onClick={() => handleToggle('mail')}
                        aria-label="Messages"
                        className={cx(btnPrimary(theme), openMenu === 'mail' && activeTriggerClass)}
                    >
                        <Mail size={15} strokeWidth={1.5} />
                        {unreadEmails > 0 && (
                            <span className="absolute top-2 end-2 w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                    </button>
                    <AnimatePresence>
                        {openMenu === 'mail' && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={POPOVER_TRANSITION}
                                className={panelClass}
                            >
                                <div className={cx('flex items-center justify-between px-4 py-3 border-b', borderClass)}>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-sm font-medium">Messages</h3>
                                        <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {unreadEmails} new
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setEmailItems((prev) => prev.map((m) => ({ ...m, unread: false })))}
                                        className="flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors duration-150 cursor-pointer"
                                    >
                                        <CheckCheck size={14} strokeWidth={1.5} />
                                        Mark all read
                                    </button>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {emailItems.map((email) => (
                                        <button
                                            key={email.id}
                                            type="button"
                                            className={cx('w-full flex items-start gap-3 px-4 py-3 text-start transition-colors duration-150 cursor-pointer', itemHover)}
                                        >
                                            <div className="shrink-0 w-9 h-9 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/5 flex items-center justify-center text-xs font-medium text-zinc-700 dark:text-zinc-200">
                                                {email.from.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className={cx('text-xs truncate', email.unread ? 'font-medium text-zinc-900 dark:text-zinc-100' : 'text-zinc-600 dark:text-zinc-300')}>
                                                        {email.from}
                                                    </span>
                                                    <span className="shrink-0 text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                                                        {email.time}
                                                    </span>
                                                </div>
                                                <p className="text-xs font-medium truncate text-zinc-700 dark:text-zinc-300 mt-0.5">
                                                    {email.subject}
                                                </p>
                                                <p className="text-xs truncate mt-0.5 text-zinc-500 dark:text-zinc-400">
                                                    {email.preview}
                                                </p>
                                            </div>
                                            {email.unread && <span className="shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 bg-primary" />}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        handleToggle('mail');
                                        navigate('/support-ticket');
                                    }}
                                    className={cx('w-full flex items-center justify-center gap-1.5 py-3 text-xs font-medium border-t text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors duration-150 cursor-pointer', borderClass)}
                                >
                                    Open support inbox
                                    <ArrowRight size={14} strokeWidth={1.5} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Theme / RightBar Settings */}
                <button
                    type="button"
                    onClick={() => setSettingsOpen(!settingsOpen)}
                    aria-label="Theme settings"
                    className={cx(btnPrimary(theme), settingsOpen && activeTriggerClass)}
                >
                    <Settings size={15} strokeWidth={1.5} />
                </button>

                <div className={cx('w-px h-5 mx-0.5 hidden sm:block', isDark ? 'bg-white/10' : 'bg-zinc-200')} />

                {/* Profile Trigger (Avatar + Name + Email) */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => handleToggle('profile')}
                        className={cx(
                            'flex items-center gap-2.5 rounded-full p-1 pe-2.5 border cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
                            openMenu === 'profile'
                                ? isDark
                                    ? 'border-white/25 bg-white/10'
                                    : 'border-primary/30 bg-primary/5'
                                : isDark
                                    ? 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                                    : 'border-zinc-200/90 bg-white hover:bg-zinc-50 shadow-xs'
                        )}
                        aria-label="Profile"
                    >
                        <img
                            src={avatarImg}
                            alt="Vraj Makvana"
                            className="h-7 w-7 rounded-full object-cover ring-1 ring-white/20 shrink-0"
                        />
                        <div className="hidden lg:block text-start leading-tight min-w-0">
                            <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">
                                Vraj Makvana
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                                vrjalcreations@gmail.com
                            </p>
                        </div>
                        <ChevronDown size={13} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                    </button>

                    <AnimatePresence>
                        {openMenu === 'profile' && (
                            <motion.div
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={POPOVER_TRANSITION}
                                className={cx(
                                    'absolute inset-e-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border backdrop-blur-2xl',
                                    isDark
                                        ? 'bg-zinc-950/80 bg-linear-to-br from-primary-950/40 via-zinc-950/85 to-primary-900/25 border-primary-300/20 text-zinc-100 ring-1 ring-inset ring-white/15 shadow-2xl shadow-black/70'
                                        : 'bg-white/85 bg-linear-to-br from-primary-50/80 via-white/90 to-primary-100/50 border-primary-200/80 text-zinc-900 ring-1 ring-inset ring-white shadow-xl shadow-primary-950/10'
                                )}
                            >
                                <div className={cx('px-4 py-3 border-b', borderClass)}>
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={avatarImg}
                                            alt="Vraj Makvana"
                                            className="w-9 h-9 rounded-full object-cover ring-1 ring-white/15 shrink-0"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-medium truncate text-zinc-900 dark:text-zinc-100">
                                                Vraj Makvana
                                            </p>
                                            <p className="text-xs truncate mt-0.5 text-zinc-500 dark:text-zinc-400">
                                                vrjalcreations@gmail.com
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="py-1.5">
                                    {[
                                        { label: 'My Profile', icon: <UserRound size={15} strokeWidth={1.5} /> },
                                        { label: 'Settings', icon: <Settings size={15} strokeWidth={1.5} /> },
                                        { label: 'Dashboard', icon: <LayoutDashboard size={15} strokeWidth={1.5} /> },
                                    ].map((item) => (
                                        <button
                                            key={item.label}
                                            type="button"
                                            onClick={() => {
                                                handleAction(item.label);
                                                handleToggle('profile');
                                            }}
                                            className={cx(
                                                'w-full flex items-center gap-2.5 px-4 py-2.5 text-start text-sm font-medium transition-colors duration-150 cursor-pointer',
                                                itemHover,
                                                isDark ? 'text-zinc-200 hover:text-white' : 'text-zinc-700 hover:text-zinc-900'
                                            )}
                                        >
                                            <span className="text-zinc-500 dark:text-zinc-400">{item.icon}</span>
                                            {item.label}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        handleToggle('profile');
                                        navigate('/login', { replace: true });
                                    }}
                                    className={cx(
                                        'w-full flex items-center gap-2.5 px-4 py-2.5 text-start text-sm font-medium border-t transition-colors duration-150 cursor-pointer text-rose-600 hover:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-400/10',
                                        borderClass
                                    )}
                                >
                                    <LogOut size={15} strokeWidth={1.5} />
                                    Logout
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
