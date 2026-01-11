import NoDataImg from '@/assets/content.png';

const NoAlerts = () => {
  return (
    <div className="w-full h-[60vh] flex flex-col items-center justify-center text-center">
      <img
        src={NoDataImg}
        alt="No Alerts"
        className="w-72 mb-6 opacity-90"
      />

      <h3 className="text-lg font-semibold text-[var(--black)] mb-1">
        No Data to Display
      </h3>

      <p className="text-sm text-gray-500 max-w-md">
        It looks like your alert box is currently empty.
      </p>
    </div>
  );
};

export default NoAlerts;
