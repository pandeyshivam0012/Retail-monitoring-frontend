import React from 'react';

const tabs = [
  { id: 'password', label: 'Change Password' },
  { id: 'language', label: 'Change Language' },
  { id: 'customisation', label: 'Customisation' },
  { id: 'subuser', label: 'Set Subuser' },
];

const ProfileTabs = ({ activeTab, onChange }) => {
  return (
    <div className="flex justify-center"> 
      <div className="flex gap-20 text-gray-200 border-b mt-15">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`pb-6 text-sm font-medium transition ${
              activeTab === tab.id
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProfileTabs;