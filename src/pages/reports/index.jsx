import { Topbar, NoContent, Loader } from '@/components';
import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';

import MenuOverlay from './components/MenuOverlay';
import ReportsFilter from './ReportsFilter';
import TravelSummaryTable from './TravelSummaryTable';
import SettingsTabs from './components/SettingsTabs';

const Reports = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [hasData, setHasData] = useState(false);

  const [showTabs, setShowTabs] = useState(false);

  const isLoading = false;

  const location = useLocation();

  useEffect(() => {

    if (location.pathname === '/reports') {
      setShowTabs(false);
    }
  }, [location.pathname]);

  return (
    <>
      <Topbar
        title="Reports"
        onFilter={() => setShowFilter(true)}
        onAdd={() => setShowTabs(true)}
      />


      {showTabs && (
        <>
          <SettingsTabs />
          <Outlet />
        </>
      )}

      {!showTabs && (
        <>
          {isLoading ? (
            <Loader size={60} className="w-full h-fit" />
          ) : !hasData ? (
            <NoContent />
          ) : (
            <div className="p-6 bg-[#F5F7FB] min-h-screen">
              <TravelSummaryTable />
            </div>
          )}
        </>
      )}

      <MenuOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {showFilter && (
        <ReportsFilter
          onClose={() => setShowFilter(false)}
          onApply={() => {
            setHasData(true);
            setShowFilter(false);
          }}
        />
      )}
    </>
  );
};

export default Reports;
