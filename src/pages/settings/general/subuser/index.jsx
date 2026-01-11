import SettingsTabs from '../../components/SettingsTabs';
import NSHSubuser from './NSHSubuser';

const NSHSubuserPage = () => {
  return (
    <div className="h-full bg-[#F8FAFC]">
      <SettingsTabs />

      <div className="p-6">
        <NSHSubuser />
      </div>
    </div>
  );
};

export default NSHSubuserPage;
