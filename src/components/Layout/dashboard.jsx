import React, { Suspense, useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/themecontext';
import { RouteSpinner } from '../ui/pageloader';
import Footer from './footer';
import Sidebar from './sidebar';
import Navbar from './navbar';
import RightBar from './rightbar';

const SIDEBAR_TRANSITION = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

const DashboardLayout = () => {
    const { theme, direction } = useTheme();
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1600);
    const [mobileSidebar, setMobileSidebar] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isLgUp, setIsLgUp] = useState(window.innerWidth >= 1024);
    const [navbarSticky, setNavbarSticky] = useState(true);
    const isSidebarExpanded = sidebarOpen || isHovered || mobileSidebar;
    const isDark = theme === 'dark';

    const contentPush = isLgUp ? (sidebarOpen ? 256 : 72) : 0;
    const contentMargin = direction === 'ltr' ? { marginLeft: contentPush } : { marginRight: contentPush };

    useEffect(() => {
        const handleResize = () => {
            setSidebarOpen(window.innerWidth >= 1600);
            setIsLgUp(window.innerWidth >= 1024);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div
            dir={direction}
            className={`min-h-screen flex relative overflow-x-clip ${
                isDark
                    ? 'bg-zinc-950 bg-linear-to-br from-primary-950/25 via-zinc-950 to-primary-950/15 text-zinc-100'
                    : 'bg-slate-50 bg-linear-to-br from-primary-50/50 via-slate-50 to-primary-100/35 text-zinc-900'
            }`}
        >
            {/* Subtle primary ambient backdrop behind glass surfaces */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                <div className="absolute -top-32 start-1/3 h-96 w-96 rounded-full bg-radial from-primary-500/20 via-primary-400/10 to-transparent blur-3xl opacity-70 dark:opacity-60" />
                <div className="absolute top-1/4 -end-20 h-96 w-96 rounded-full bg-radial from-primary-400/15 via-primary-500/10 to-transparent blur-3xl opacity-60 dark:opacity-50" />
                <div className="absolute -bottom-24 -start-16 h-80 w-80 rounded-full bg-radial from-primary-600/15 via-primary-500/5 to-transparent blur-3xl opacity-50 dark:opacity-45" />
            </div>
            <Sidebar
                isSidebarExpanded={isSidebarExpanded}
                mobileSidebar={mobileSidebar}
                setMobileSidebar={setMobileSidebar}
                isHovered={isHovered}
                setIsHovered={setIsHovered}
                isLgUp={isLgUp}
            />

            {/* MAIN */}
            <motion.div
                animate={contentMargin}
                transition={SIDEBAR_TRANSITION}
                className="flex-1 min-w-0 flex flex-col w-0 relative z-10"
            >
                <Navbar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    isSidebarExpanded={isSidebarExpanded}
                    setMobileSidebar={setMobileSidebar}
                    settingsOpen={settingsOpen}
                    setSettingsOpen={setSettingsOpen}
                    sticky={navbarSticky}
                />

                {/* PAGE CONTENT */}
                <div className="flex-1 min-w-0 flex flex-col justify-between relative">
                    <div className="flex-1 min-w-0 relative z-10 overflow-x-clip">
                        <Suspense fallback={<RouteSpinner />}>
                            <Outlet />
                        </Suspense>
                    </div>

                    <div className="relative z-10">
                        <Footer />
                    </div>
                </div>
            </motion.div>

            <RightBar
                settingsOpen={settingsOpen}
                setSettingsOpen={setSettingsOpen}
                navbarSticky={navbarSticky}
                setNavbarSticky={setNavbarSticky}
            />
        </div>
    );
};

export default DashboardLayout;
