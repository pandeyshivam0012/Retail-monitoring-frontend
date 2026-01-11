import { Navigate } from 'react-router';

import { DashboardLayout, PublicLayout } from '@/layouts';
import {
  Dashboard,
  Tracking,
  Reports,
  Alerts,
  Settings,
  Help,
  Login,
  NotFound,
  ProfileSettings,
} from '@/pages';

import TravelDaily from '@/pages/reports/TravelDaily';
import TravelDetails from '@/pages/reports/TravelDetails';

import MyAccountPage from '@/pages/settings/general/my-account';
import UserSettingPage from '@/pages/settings/general/user-setting';
import MapPage from '@/pages/settings/general/map';
import EmailPage from '@/pages/settings/general/email';
import SMSPage from '@/pages/settings/general/sms';
import NSHSubuserPage from '@/pages/settings/general/subuser';

const routes = [
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Dashboard /> },

      { path: 'tracking', element: <Tracking /> },

      {
        path: 'reports',
        element: <Reports />, // must render <Outlet />
        children: [
          {
            index: true,
            element: <Navigate to="travel-daily-summary" replace />,
          },
          {
            path: 'travel-daily-summary',
            element: <TravelDaily />,
          },
          {
            path: 'travel-details',
            element: <TravelDetails />,
          },
        ],
      },

      { path: 'alerts', element: <Alerts /> },

      {
        path: 'settings',
        element: <Settings />,
        children: [
          { path: 'general/nsh/my-account', element: <MyAccountPage /> },
          { path: 'general/nsh/user-setting', element: <UserSettingPage /> },
          { path: 'general/nsh/map', element: <MapPage /> },
          { path: 'general/nsh/email', element: <EmailPage /> },
          { path: 'general/nsh/sms', element: <SMSPage /> },
          { path: 'general/nsh/subuser', element: <NSHSubuserPage /> },
        ],
      },

      { path: 'help', element: <Help /> },
      { path: 'profile-settings', element: <ProfileSettings /> },
    ],
  },

  {
    path: '/login',
    element: <PublicLayout />,
    children: [{ index: true, element: <Login /> }],
  },

  { path: '*', element: <NotFound /> },
];

export default routes;
