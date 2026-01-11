import { useEffect, useState } from 'react';
import AlertsModal from './AlertsModal';

const Alerts = () => {
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    setShowModal(true);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  const handleClose = () => {
    setShowModal(false);
    setTimeout(() => {
      window.history.back();
    }, 100);
  };

  if (!showModal) return null;

  return (
    
    <div className="fixed inset-0 z-50">
     
      <AlertsModal onClose={handleClose} />
    </div>
  );
};

export default Alerts;