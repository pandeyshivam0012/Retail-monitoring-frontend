import SettingsTabs from '../../components/SettingsTabs';
import UserSetting from './UserSetting';

const UserSettingPage = () => {
  return (
    <div className="h-full bg-[#F8FAFC]">
      <SettingsTabs />

      <div className="p-6">
        <UserSetting />
      </div>
    </div>
  );
};

export default UserSettingPage;
