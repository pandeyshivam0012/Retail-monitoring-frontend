import { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import DataAccessTab from './DataAccessTab';
import AuthenticationTab from './AuthenticationTab';
import UserSettingTab from './UserSettingTab';

const Input = ({ label, placeholder }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <input
      placeholder={placeholder}
      className="px-4 py-2 rounded-full border text-sm bg-gray-50 border-gray-300"
    />
  </div>
);

const AddSubuserModal = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('My Account');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-xl w-[520px] h-[600px] relative flex flex-col">

       
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
        >
          <IoClose size={20} />
        </button>

      
        <div className="px-6 pt-6">
          <h3 className="text-sm mb-4">Add NSH Subuser</h3>

      
          <div className="flex gap-4 border-b border-gray-200 text-xs">
            {[
              'My Account',
              'Screen Access',
              'Data Access',
              'User Setting',
              'Authentication',
            ].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
                    : 'text-gray-500'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'My Account' && (
            <div className="px-6 py-4 space-y-4">
              <Input label="User Name*" placeholder="Use Email Address As a Username" />
              <Input label="Confirm Username*" placeholder="Confirm Username" />
              <Input label="Share Credentials Via" placeholder="Share Credentials Via" />

              <div>
                <label className="text-xs text-gray-500 mb-1 block">
                  Share Credentials Via
                </label>
                <div className="flex gap-4 text-xs">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="share" defaultChecked />
                    EMAIL
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="share" />
                    SMS
                  </label>
                </div>
              </div>

              <Input label="Password*" placeholder="Password" />
              <Input label="Retype Password*" placeholder="Retype Password" />
              <Input label="Mobile Number" placeholder="+91 000 0000 000" />
              <Input label="Password Recovery Email" placeholder="Email" />
            </div>
          )}

          {activeTab === 'Data Access' && <DataAccessTab />}
          {activeTab === 'Authentication' && <AuthenticationTab />}
          {activeTab === 'User Setting' && <UserSettingTab />}

        </div>

       
        {activeTab === 'My Account' && (
          <div className="border-t border-gray-200 px-6 py-4 flex justify-center">
            <button className="px-10 py-2 rounded-full bg-blue-600 text-white text-sm">
              Apply
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddSubuserModal;
