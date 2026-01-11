import { useEffect, useRef, useState } from 'react';
import { IoChevronForward } from 'react-icons/io5';
import { useLocation } from 'react-router';

const REPORT_GROUPS = [
  'Tracking',
  'Geofence- address',
  'Sensor',
  'Alert',
  'Job',
  'Driver Behaviour',
  'Logs',
  'KPI',
  'Documents',
];

const TRACKING_MENU = [
  'Travel',
  'Trip',
  'Stoppage',
  'Idle',
  'Inactive',
  'Vehicle Status',
  'Vehicle Battery Status',
  'Daywise Distance',
  'Work Hour Summary',
];

const MenuOverlay = ({ isOpen, onClose }) => {
  const location = useLocation();
  const overlayRef = useRef(null);

  const [activeGroup, setActiveGroup] = useState(null);
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    setVisible(isOpen);
    if (!isOpen) setActiveGroup(null);
  }, [isOpen]);


  useEffect(() => {
    if (location.pathname === '/reports') {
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
    <div className="fixed inset-0 z-40 mt-36">
      <div className="absolute inset-0" />

      <div
        ref={overlayRef}
        className="absolute left-[96px] top-[72px] flex px-2 p-3 gap-2 text-xs"
      >
        {/* LEFT COLUMN */}
        <div className="w-[150px] bg-white rounded-xl  p-1 h-fit">
          {REPORT_GROUPS.map((item) => (
            <div
              key={item}
              onMouseEnter={() => setActiveGroup(item)}
              className={` border-b border-gray-200  flex items-center justify-between px-1 py-2 rounded-lg cursor-pointer
                ${
                  activeGroup === item
                    ? 'text-blue-600 font-medium'
                    : 'text-gray-700'
                }`}
            >
              {item}
              <IoChevronForward className="text-sm" />
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN */}
        {activeGroup === 'Tracking' && (
          <div className="w-[180px] bg-white rounded-xl shadow-sm p-1 h-fit">
            {TRACKING_MENU.map((item) => (
              <div
                key={item}
                className="px-3 py-2 border-b border-gray-200 last:border-none
                           cursor-pointer text-gray-700 hover:text-blue-600 rounded-md"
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

export default MenuOverlay;
