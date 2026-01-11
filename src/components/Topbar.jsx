import { useNavigate, useLocation } from 'react-router';
import {
  BiSliderAlt,
  FiLogOut,
  FiSettings,
  FiSearch,
} from '@/assets';
import { FiPlus } from 'react-icons/fi';

const Topbar = ({ title, onFilter, onSettings, onAdd }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isSettingsPage = location.pathname.startsWith('/settings');
  const isReportsPage = location.pathname.startsWith('/reports');

  const showAddButton = isSettingsPage || isReportsPage;

  const handleAddClick = () => {
    if (isSettingsPage) {
      navigate('/settings/general/nsh/my-account');
      return;
    }

    if (isReportsPage && onAdd) {
      onAdd();
    }
  };

  return (
    <header className="bg-white p-4 shadow border-b border-gray-200 flex-between sticky top-0 z-10">
      <span className="text-lg font-semibold text-[var(--black)]">
        {title}
      </span>

      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative flex items-center">
          <FiSearch className="absolute left-3 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search for something..."
            className="pl-10 border border-gray-200 rounded-full px-4 py-2 text-sm
                       focus:outline-none focus:ring-1 focus:ring-gray-200
                       bg-[var(--primary-light)] w-64"
          />
        </div>

        {showAddButton && (
          <button
            onClick={handleAddClick}
            className="w-5 h-5 rounded-full flex items-center justify-center
                       bg-[var(--primary)] text-white transition"
            aria-label="Add"
            title="Add"
          >
            <FiPlus className="w-3 h-3" />
          </button>
        )}

        <BiSliderAlt
          className="w-6 h-6 text-gray-500 cursor-pointer hover:text-[var(--primary)]"
          onClick={onFilter}
        />

        {/* Settings */}
        <FiSettings
          className="w-6 h-6 text-gray-500 cursor-pointer hover:text-[var(--primary)]"
          onClick={onSettings}
        />

        {/* Logout */}
        <FiLogOut
          className="w-6 h-6 text-gray-500 cursor-pointer hover:text-red-500"
          onClick={() => navigate('/login')}
        />
      </div>
    </header>
  );
};

export default Topbar;
