import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Topbar } from '@/components';
import NSH from './general/NSH';
import SettingsMenuOverlay from './components/SettingsMenuOverlay';

const Settings = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(true);
  }, [location.pathname]);

  const isChildRoute =
    location.pathname !== '/settings';

  return (
    <div className="relative h-full bg-gray-100">
      <Topbar title="NSH" />

      <div className="h-[calc(100%-64px)] relative">
        {!isChildRoute && <NSH />}
        <Outlet />
      </div>
      <SettingsMenuOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
};

export default Settings;
