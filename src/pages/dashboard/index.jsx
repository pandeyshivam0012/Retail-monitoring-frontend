import { useState } from 'react';

import KPIChart from './KPIChart';
import DashboardCard from './KPICards';
import DashboardFilter from './DashboardFilter';
import WidgetSettings from './WidgetSettings';

import { Topbar, NoContent, Loader } from '@/components';

const ALL_WIDGETS = [
  'Operating Time %',
  'Beat Coverage %',
  'Average Start Time',
  'Major Stoppages (Count)',
  'Operating Time 1 %',
  'Operating Time 2 %',
];

const Dashboard = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [showWidgetSettings, setShowWidgetSettings] = useState(false);

  const [hasData, setHasData] = useState(false);
  const [visibleWidgets, setVisibleWidgets] = useState(ALL_WIDGETS);

  const isLoading = false;

  return (
    <>
      <Topbar
        title="KPI Dashboard"
        onFilter={() => setShowFilter(true)}
        onSettings={() => setShowWidgetSettings(true)}
      />
      {isLoading ? (
        <Loader size={60} className="w-full h-fit" />
      ) : !hasData ? (
        <NoContent />
      ) : (
        <div className="py-6 px-6 space-y-6 bg-[#F5F7FB] min-h-screen">
          <DashboardCard />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {visibleWidgets.map((title) => (
              <KPIChart key={title} title={title} />
            ))}
          </div>
        </div>
      )}
      {showFilter && (
        <DashboardFilter
          onClose={() => setShowFilter(false)}
          onApply={() => {
            setHasData(true);
            setShowFilter(false);
          }}
        />
      )}
      {showWidgetSettings && (
        <WidgetSettings
          selected={visibleWidgets}
          onClose={() => setShowWidgetSettings(false)}
          onApply={(widgets) => {
            setVisibleWidgets(widgets);
            setShowWidgetSettings(false);
          }}
        />
      )}
    </>
  );
};

export default Dashboard;
