import { NavLink, useNavigate } from 'react-router';

const TABS = [
  { label: 'My Account', to: '/settings/general/nsh/my-account' },
  { label: 'User Setting', to: '/settings/general/nsh/user-setting' },
  { label: 'Map', to: '/settings/general/nsh/map' },
  { label: 'Email', to: '/settings/general/nsh/email' },
  { label: 'SMS', to: '/settings/general/nsh/sms' },
  { label: 'Payment Gateway', to: '/settings/general/nsh/payment-gateway' },
  { label: 'NSH Subuser', to: '/settings/general/nsh/subuser' },
  { label: 'IVR', to: '/settings/general/nsh/ivr' },
  { label: 'ChatBot', to: '/settings/general/nsh/chatbot' },
  { label: 'Social Media API', to: '/settings/general/nsh/social-api' },
  { label: 'Document', to: '/settings/general/nsh/document' },
  { label: 'Authentication', to: '/settings/general/nsh/authentication' },
  { label: 'SSO', to: '/settings/general/nsh/sso' },
];

const SettingsTabs = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-6 border-b border-gray-200 px-6 h-14 ">
      
      <button
        onClick={() => navigate('/settings')}
        className="px-4 py-1 text-sm border border-blue-500 text-blue-600 rounded-full hover:bg-blue-50 transition"
      >
        Exit
      </button>

      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {TABS.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            className={({ isActive }) =>
              `text-sm font-normal whitespace-nowrap pb-[10px] transition-all ${
                isActive
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 border-b-2 border-transparent hover:text-blue-600'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default SettingsTabs;
