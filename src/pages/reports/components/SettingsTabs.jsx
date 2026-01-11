import { NavLink, useNavigate } from 'react-router';

const TABS = [
  { label: 'Travel Daily Summary', to: '/reports/travel-daily-summary' },
  { label: 'Travel Details', to: '/reports/travel-details' },
];

const SettingsTabs = () => {
  const navigate = useNavigate();

  return (
    <div className='px-3 bg-gray-50'>
    <div className="flex items-center gap-6 border-b border-gray-200 px-6 h-[56px] ">

      <button
        onClick={() => navigate('/reports')}
        className="px-4 py-1.5 text-sm border border-blue-500 text-blue-600 rounded-full hover:bg-blue-50 transition"
      >
        Exit
      </button>


      <div className="flex gap-8">
        {TABS.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            end
            className={({ isActive }) =>
              `text-sm pb-[14px] transition-all ${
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
    </div>
  );
};

export default SettingsTabs;
