import { useEffect, useRef, useState } from 'react';
import { IoChevronForward } from 'react-icons/io5';
import { useLocation } from 'react-router';

const GENERAL_MENU = [
  'NSH',
  'GM',
  'ASM',
  'SO User', 
  'SO',
  'Vehicle',
  'Driver',
  'Alert',
  'Reminder Rule',
  'Template',
];

const MASTER_MENU = [
  'Job',
  'KPI Configuration',
  'Escalation Configuration',
  'Address',
  'Geofence',
  'SOP Definition',
];

const SettingsMenuOverlay = ({ isOpen, onClose }) => {
  const location = useLocation();
  const overlayRef = useRef(null);

  const [activeGroup, setActiveGroup] = useState(null);
  const [visible, setVisible] = useState(isOpen);

  

  useEffect(() => {
    if (location.pathname === '/settings') {
      setVisible(true);
    }
  }, [location]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (overlayRef.current && !overlayRef.current.contains(e.target)) {
        setVisible(false);
        setActiveGroup(null); 
        onClose();
      }
    };

    if (visible) {
      document.addEventListener('mousedown', handleOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0" />

      <div
        ref={overlayRef}
        className="absolute left-[96px] top-[72px] flex px-5 p-3 gap-2 text-xs"
      >
        
        <div className="w-[150px] bg-white rounded-xl shadow-sm p-1 gap-2 h-fit mt-73">
          <div
            className={`flex items-center justify-between px-2 py-2 rounded-lg cursor-pointer ${
              activeGroup === 'general'
                ? 'text-blue-600 font-medium'
                : 'text-gray-700'
            }`}
            onClick={() => setActiveGroup('general')}
          >
            General
            <IoChevronForward className="text-sm" />
          </div>

          <div className="h-px bg-gray-200 my-2" />

          <div
            className={`flex items-center justify-between px-2 py-2 rounded-lg cursor-pointer ${
              activeGroup === 'master'
                ? 'text-blue-600 font-medium'
                : 'text-gray-700'
            }`}
            onClick={() => setActiveGroup('master')}
          >
            Master
            <IoChevronForward className="text-sm" />
          </div>
        </div>

        {activeGroup && (
          <div className="w-[180px] bg-white rounded-xl shadow-sm p-2 h-fit mt-73">
            {(activeGroup === 'general'
              ? GENERAL_MENU
              : MASTER_MENU
            ).map((item) => (
              <div
                key={item}
                className="px-3 py-2 border-b border-gray-200 last:border-none cursor-pointer
                           text-gray-700 hover:text-blue-600 rounded-md"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsMenuOverlay;
