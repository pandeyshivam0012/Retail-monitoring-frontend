import { useState } from 'react';
import NoAlerts from './NoAlerts';

const AlertsTabs = () => {
  const [active, setActive] = useState('alerts');

  return (
    <>
      <div className="flex gap-6 px-5 pt-4 text-sm">
        {['alerts', 'notifications'].map(tab => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-2 border-b-2 transition ${
              active === tab
                ? 'border-blue-500 text-blue-600 font-medium'
                : 'border-transparent text-gray-400'
            }`}
          >
            {tab === 'alerts' ? 'Alerts' : 'Notifications'}
          </button>
        ))}
      </div>

      <div className="flex-1 flex-center">
        <NoAlerts />
      </div>
    </>
  );
};

export default AlertsTabs;
