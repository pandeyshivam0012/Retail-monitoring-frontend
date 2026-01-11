import Email from './Email';
import SettingsTabs from '../../components/SettingsTabs';
const EmailPage = () => {
  return (
    <div className="h-full bg-[#F8FAFC]">
        <SettingsTabs />
        <div className="p-6">
      <Email />
      </div>
    </div>
  );
};

export default EmailPage;
