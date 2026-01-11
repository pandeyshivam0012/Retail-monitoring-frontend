import SettingsTabs from '../../components/SettingsTabs';
import Map from './Map';

const MapPage = () => {
  return (
    <div className="h-full bg-[#F8FAFC]">
    
      <SettingsTabs />

      <div className="p-6">
        <Map />
      </div>
    </div>
  );
};

export default MapPage;
