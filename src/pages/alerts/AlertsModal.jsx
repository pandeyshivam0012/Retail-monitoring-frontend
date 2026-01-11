import { useEffect } from 'react';
import AlertsTabs from './AlertsTabs';
import { IoClose } from 'react-icons/io5';

const AlertsModal = ({ onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

      <div 
        className="bg-white w-full max-w-[450px] h-[560px] rounded-xl shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-between px-5 py-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600">Alerts</h3>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Close Alerts"
          >
            <IoClose size={14} />
          </button>
        </div>
        <AlertsTabs />
      </div>
    </div>
  );
};

export default AlertsModal;