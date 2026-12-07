import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import DashboardLayout from '../components/Layout/dashboard';
import { SplashLoader } from '../components/ui/pageloader';

// Dashboard pages
const Overview = lazy(() => import('../components/pages/dashboard/overview'));
const Analytics = lazy(() => import('../components/pages/dashboard/analytics'));
const Security = lazy(() => import('../components/pages/dashboard/security'));
const Invoices = lazy(() => import('../components/pages/dashboard/invoices'));
const Verification = lazy(() => import('../components/pages/dashboard/verification'));
const Billing = lazy(() => import('../components/pages/dashboard/billing'));
const Approvals = lazy(() => import('../components/pages/dashboard/approvals'));
const ServiceStatus = lazy(() => import('../components/pages/dashboard/servicestatus'));
const SupportTicket = lazy(() => import('../components/pages/dashboard/supportticket'));
const Settings = lazy(() => import('../components/pages/dashboard/settings'));

// Auth & error pages
const Login = lazy(() => import('../components/pages/auth/login'));
const Register = lazy(() => import('../components/pages/auth/register'));
const ForgotPassword = lazy(() => import('../components/pages/auth/forgotPassword'));
const ResetPassword = lazy(() => import('../components/pages/auth/resetpassword'));
const VerifyEmail = lazy(() => import('../components/pages/auth/verifyemail'));
const NotFound = lazy(() => import('../components/pages/errors/404'));
const ServerError = lazy(() => import('../components/pages/errors/500'));

// UI element pages
const ChartUi = lazy(() => import('../components/uielements/chartui'));
const TableUi = lazy(() => import('../components/uielements/tableui'));
const AccordionUi = lazy(() => import('../components/uielements/accordionUi'));
const AlertsUi = lazy(() => import('../components/uielements/alertsui'));
const AvatarsUi = lazy(() => import('../components/uielements/avatarsui'));
const BadgesUi = lazy(() => import('../components/uielements/badgesui'));
const ButtonsUi = lazy(() => import('../components/uielements/buttonsui'));
const ProgressBarsUi = lazy(() => import('../components/uielements/progressbarsui'));
const BreadcrumbsUi = lazy(() => import('../components/uielements/breadcrumbsui'));
const CardUi = lazy(() => import('../components/uielements/cardui'));
const DropDownUi = lazy(() => import('../components/uielements/dropdownsui'));
const InputUi = lazy(() => import('../components/uielements/inputui'));
const ModalsUi = lazy(() => import('../components/uielements/modalsui'));
const PaginationUi = lazy(() => import('../components/uielements/paginationui'));
const SpinnerUi = lazy(() => import('../components/uielements/spinnerui'));

const STANDALONE_ROUTES = [
  { path: 'login', Component: Login },
  { path: 'register', Component: Register },
  { path: 'forgot-password', Component: ForgotPassword },
  { path: 'reset-password', Component: ResetPassword },
  { path: 'verify-email', Component: VerifyEmail },
  { path: '404', Component: NotFound },
  { path: '500', Component: ServerError },
];

const DASHBOARD_ROUTES = [
  { path: 'overview', Component: Overview },
  { path: 'analytics', Component: Analytics },
  { path: 'security', Component: Security },
  { path: 'invoices', Component: Invoices },
  { path: 'billing', Component: Billing },
  { path: 'verification', Component: Verification },
  { path: 'service-status', Component: ServiceStatus },
  { path: 'support-ticket', Component: SupportTicket },
  { path: 'approvals', Component: Approvals },
  { path: 'settings', Component: Settings },
  { path: 'tables', Component: TableUi },
  { path: 'charts', Component: ChartUi },
  { path: 'ui-elements/accordion', Component: AccordionUi },
  { path: 'ui-elements/alerts', Component: AlertsUi },
  { path: 'ui-elements/avatars', Component: AvatarsUi },
  { path: 'ui-elements/badges', Component: BadgesUi },
  { path: 'ui-elements/buttons', Component: ButtonsUi },
  { path: 'ui-elements/progressbars', Component: ProgressBarsUi },
  { path: 'ui-elements/breadcrumbs', Component: BreadcrumbsUi },
  { path: 'ui-elements/card', Component: CardUi },
  { path: 'ui-elements/dropdowns', Component: DropDownUi },
  { path: 'ui-elements/input', Component: InputUi },
  { path: 'ui-elements/modals', Component: ModalsUi },
  { path: 'ui-elements/pagination', Component: PaginationUi },
  { path: 'ui-elements/spinner', Component: SpinnerUi },
];

const TOAST_OPTIONS = {
  duration: 3000,
  className:
    'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-white/10 text-sm font-medium px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md',
  success: {
    className: 'border-emerald-500/40',
    iconTheme: { primary: '#22c55e', secondary: '#ffffff' },
  },
  error: {
    className: 'border-rose-500/40',
    iconTheme: { primary: '#ef4444', secondary: '#ffffff' },
  },
};

const RoutePath = () => (
  <>
    <Toaster toastOptions={TOAST_OPTIONS} />
    <Suspense fallback={<SplashLoader />}>
      <Routes>
        {STANDALONE_ROUTES.map((route) => {
          const RouteView = route.Component;
          return <Route key={route.path} path={route.path} element={<RouteView />} />;
        })}

        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          {DASHBOARD_ROUTES.map((route) => {
            const RouteView = route.Component;
            return <Route key={route.path} path={route.path} element={<RouteView />} />;
          })}
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </>
);

export default RoutePath;
