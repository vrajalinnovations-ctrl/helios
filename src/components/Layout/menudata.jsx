import React from 'react';
import {
    LayoutDashboard,
    LineChart,
    Shield,
    Receipt,
    CreditCard,
    UserCheck,
    Server,
    LifeBuoy,
    ClipboardCheck,
    Settings,
    KeyRound,
    AlertCircle,
    Layers,
    BarChart3,
    Table,
} from 'lucide-react';

// ---- menu config: add a new item anywhere in this array to extend the sidebar ----
// Plain item:   { title, icon, path }
// Dropdown:     { title, icon, submenu: [{ title, path }, ...] }
// New group:    { section: 'Label' }
export const menuItems = [
    { section: 'Dashboards' },
    { title: 'Overview', icon: <LayoutDashboard size={16} strokeWidth={1.5} />, path: '/' },
    { title: 'Analytics', icon: <LineChart size={16} strokeWidth={1.5} />, path: '/analytics' },
    { title: 'Security', icon: <Shield size={16} strokeWidth={1.5} />, path: '/security' },
    { title: 'Invoices & Logs', icon: <Receipt size={16} strokeWidth={1.5} />, path: '/invoices' },
    { section: 'Operations' },
    { title: 'Billing & Accounts', icon: <CreditCard size={16} strokeWidth={1.5} />, path: '/billing' },
    { title: 'User Verification', icon: <UserCheck size={16} strokeWidth={1.5} />, path: '/verification' },
    { title: 'Service Status', icon: <Server size={16} strokeWidth={1.5} />, path: '/service-status' },
    { title: 'Support Tickets', icon: <LifeBuoy size={16} strokeWidth={1.5} />, path: '/support-ticket' },
    { title: 'Approval Queue', icon: <ClipboardCheck size={16} strokeWidth={1.5} />, path: '/approvals' },
    { title: 'Settings', icon: <Settings size={16} strokeWidth={1.5} />, path: '/settings' },
    { section: 'Authentication' },
    {
        title: 'Authentication',
        icon: <KeyRound size={16} strokeWidth={1.5} />,
        submenu: [
            { title: 'Login', path: '/login' },
            { title: 'Register', path: '/register' },
            { title: 'Forgot password', path: '/forgot-password' },
            { title: 'Reset password', path: '/reset-password' },
            { title: 'Verify email', path: '/verify-email' },
        ],
    },
    {
        title: 'Error',
        icon: <AlertCircle size={16} strokeWidth={1.5} />,
        submenu: [
            { title: '404', path: '/404' },
            { title: '500', path: '/500' },
        ],
    },
    { section: 'Components' },
    {
        title: 'UI elements',
        icon: <Layers size={16} strokeWidth={1.5} />,
        submenu: [
            { title: 'Accordion', path: '/ui-elements/accordion' },
            { title: 'Alerts', path: '/ui-elements/alerts' },
            { title: 'Avatars', path: '/ui-elements/avatars' },
            { title: 'Badges', path: '/ui-elements/badges' },
            { title: 'Breadcrumbs', path: '/ui-elements/breadcrumbs' },
            { title: 'Buttons', path: '/ui-elements/buttons' },
            { title: 'Cards', path: '/ui-elements/card' },
            { title: 'Dropdowns', path: '/ui-elements/dropdowns' },
            { title: 'Input', path: '/ui-elements/input' },
            { title: 'Modals', path: '/ui-elements/modals' },
            { title: 'Progress bars', path: '/ui-elements/progressbars' },
            { title: 'Pagination', path: '/ui-elements/pagination' },
            { title: 'Spinner', path: '/ui-elements/spinner' },
        ],
    },
    { title: 'Charts', icon: <BarChart3 size={16} strokeWidth={1.5} />, path: '/charts' },
    { title: 'Tables', icon: <Table size={16} strokeWidth={1.5} />, path: '/tables' },
];
