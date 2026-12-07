import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Settings } from 'lucide-react';
import { useTheme } from '../context/themecontext';
import { menuItems } from './menudata';
import BrandLogo from '../ui/brandlogo';
import {
    cx,
    sectionHeaderClass,
    navItemClass,
    dropdownBtnClass,
    subItemClass,
    labelFade,
} from './stylehelpers';

const SIDEBAR_TRANSITION = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

const Sidebar = ({ isSidebarExpanded, mobileSidebar, setMobileSidebar, isHovered, setIsHovered, isLgUp }) => {
    const { theme, direction } = useTheme();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [expandedMenus, setExpandedMenus] = useState({});
    const isDark = theme === 'dark';

    const showLabels = isSidebarExpanded || isHovered;
    const sidebarWidth = showLabels ? 256 : 72;
    const isOffscreen = !isLgUp && !mobileSidebar;
    const sidebarX = isOffscreen ? (direction === 'ltr' ? -300 : 300) : 0;

    const toggleMenu = (title, currentlyExpanded) =>
        setExpandedMenus((prev) => {
            if (currentlyExpanded) return { ...prev, [title]: false };
            const closed = Object.fromEntries(Object.keys(prev).map((k) => [k, false]));
            return { ...closed, [title]: true };
        });

    const goTo = (path) => {
        if (mobileSidebar) {
            setMobileSidebar(false);
        }
        navigate(path);
    };

    return (
        <>
            {mobileSidebar && (
                <div
                    onClick={() => setMobileSidebar(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
                />
            )}

            <motion.aside
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                animate={{ width: sidebarWidth, x: sidebarX }}
                transition={SIDEBAR_TRANSITION}
                data-lenis-prevent
                className={cx(
                    'fixed z-50 top-0 bottom-0 flex flex-col overflow-y-auto overflow-x-hidden border-e backdrop-blur-2xl',
                    direction === 'ltr' ? 'left-0' : 'right-0',
                    isDark
                        ? 'bg-zinc-950/75 bg-linear-to-b from-primary-950/35 via-zinc-950/85 to-primary-900/20 border-primary-300/15'
                        : 'bg-white/75 bg-linear-to-b from-primary-50/75 via-white/85 to-primary-100/45 border-primary-200/80'
                )}
            >
                {/* LOGO */}
                <div
                    className={cx(
                        'sticky top-0 z-10 h-20 shrink-0 flex items-center border-b px-4 backdrop-blur-md',
                        showLabels ? 'justify-between' : 'justify-center',
                        isDark
                            ? 'bg-zinc-950/50 border-primary-300/15'
                            : 'bg-white/80 border-primary-200/70'
                    )}
                >
                    <button
                        type="button"
                        onClick={() => goTo('/')}
                        aria-label="Go to overview"
                        className="h-9 shrink-0 rounded-lg flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                        <BrandLogo compact={!showLabels} />
                    </button>
                    {showLabels && (
                        <span
                            className={cx(
                                'text-xs font-mono px-2 py-0.5 rounded-full border',
                                isDark
                                    ? 'border-white/10 bg-white/5 text-zinc-400'
                                    : 'border-zinc-200 bg-zinc-100 text-zinc-500'
                            )}
                        >
                            v1.0
                        </span>
                    )}
                </div>

                {/* MENU */}
                <nav aria-label="Sidebar navigation" className="flex-1 p-3 flex flex-col gap-1">
                    {menuItems.map((item, index) => {
                        if (item.section) {
                            return showLabels ? (
                                <div key={index} className="pt-5 pb-1.5 px-3 first:pt-2">
                                    <h3 className={cx('text-xs font-medium', sectionHeaderClass(theme))}>
                                        {item.section}
                                    </h3>
                                </div>
                            ) : (
                                <div
                                    key={index}
                                    className={cx(
                                        'my-2 mx-2 h-px',
                                        isDark ? 'bg-white/10' : 'bg-zinc-200/80'
                                    )}
                                />
                            );
                        }

                        const hasActiveChild = item.submenu?.some((sub) => sub.path === pathname);
                        const isExpanded =
                            item.title in expandedMenus ? expandedMenus[item.title] : Boolean(hasActiveChild);

                        if (!item.submenu) {
                            return (
                                <NavLink key={index} to={item.path} onClick={() => goTo(item.path)}>
                                    {({ isActive }) => (
                                        <div className={navItemClass(theme, isActive)}>
                                            <span className="w-5 flex items-center justify-center shrink-0">
                                                {item.icon}
                                            </span>
                                            <span className={labelFade(showLabels)}>
                                                <span className="text-sm">{item.title}</span>
                                            </span>
                                        </div>
                                    )}
                                </NavLink>
                            );
                        }

                        return (
                            <div key={index}>
                                <button
                                    type="button"
                                    onClick={() => toggleMenu(item.title, isExpanded)}
                                    aria-expanded={Boolean(isExpanded)}
                                    className={dropdownBtnClass(theme, hasActiveChild)}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="w-5 flex items-center justify-center shrink-0">
                                            {item.icon}
                                        </span>
                                        <span className={labelFade(showLabels)}>
                                            <span className="text-sm">{item.title}</span>
                                        </span>
                                    </div>
                                    {showLabels && (
                                        <ChevronDown
                                            size={14}
                                            strokeWidth={1.5}
                                            className={cx(
                                                'shrink-0 transition-transform duration-150 ease-out',
                                                isExpanded ? 'rotate-180' : '',
                                                isDark ? 'text-zinc-500' : 'text-zinc-400'
                                            )}
                                        />
                                    )}
                                </button>

                                {showLabels && isExpanded && (
                                    <div
                                        className={cx(
                                            'mt-1 ms-5 ps-3 border-s flex flex-col gap-0.5',
                                            isDark ? 'border-white/10' : 'border-zinc-200/80'
                                        )}
                                    >
                                        {item.submenu.map((sub, sIdx) => (
                                            <NavLink key={sIdx} to={sub.path} onClick={() => goTo(sub.path)}>
                                                {({ isActive }) => (
                                                    <div className={subItemClass(theme, isActive)}>
                                                        <span className="truncate">{sub.title}</span>
                                                    </div>
                                                )}
                                            </NavLink>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>

                {/* BOTTOM PINNED SETTINGS */}
                <div
                    className={cx(
                        'sticky bottom-0 p-3 border-t backdrop-blur-md',
                        isDark
                            ? 'border-primary-300/15 bg-zinc-950/55'
                            : 'border-primary-200/70 bg-white/80'
                    )}
                >
                    <NavLink to="/settings" onClick={() => goTo('/settings')}>
                        {({ isActive }) => (
                            <div className={navItemClass(theme, isActive)}>
                                <span className="w-5 flex items-center justify-center shrink-0">
                                    <Settings size={16} strokeWidth={1.5} />
                                </span>
                                <span className={labelFade(showLabels)}>
                                    <span className="text-sm">Workspace settings</span>
                                </span>
                            </div>
                        )}
                    </NavLink>
                </div>
            </motion.aside>
        </>
    );
};

export default Sidebar;
