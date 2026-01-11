import { useState } from 'react';
import { Topbar } from '@/components';

import ProfileTabs from './ProfileTabs';
import ChangePassword from './ChangePassword';
import ChangeLanguage from './ChangeLanguage';
import Customisation from './Customisation';
import SetSubUser from './SetSubUser';

const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState('password');

  const renderContent = () => {
    switch (activeTab) {
      case 'password':
        return <ChangePassword />;
      case 'language':
        return <ChangeLanguage />;
      case 'customisation':
        return <Customisation />;
      case 'subuser':
        return <SetSubUser />;
      default:
        return null;
    }
  };

  return (
    <>
      <Topbar title="Profile Setting" />

      <div className="p-4 bg-[#ebeced] min-h-screen">
        <div className="bg-white  shadow-sm h-158 w-349">
          <ProfileTabs activeTab={activeTab} onChange={setActiveTab} />
          <div className="mt-10">{renderContent()}</div>
        </div>
      </div>
    </>
  );
};

export default ProfileSettings;



