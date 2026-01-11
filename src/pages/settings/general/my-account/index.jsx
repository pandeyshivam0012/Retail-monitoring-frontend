import SettingsTabs from '../../components/SettingsTabs';
import MyAccount from './MyAccount';

const MyAccountPage = () => {
  return (
    <div className="h-[90rem] bg-[#f2f6fa]">
      <SettingsTabs />

      <div className="p-6">
        <MyAccount />
      </div>
    </div>
  );
};

export default MyAccountPage;
