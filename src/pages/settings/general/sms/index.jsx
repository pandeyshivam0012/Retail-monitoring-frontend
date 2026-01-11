import SettingsTabs from '../../components/SettingsTabs';
import SMS from './SMS';

const SMSPage = () => {
  return (
    <div className="h-full bg-[#F8FAFC]">
      <SettingsTabs />

      <div className="p-6">
        <SMS />
      </div>
    </div>
  );
};

export default SMSPage;
