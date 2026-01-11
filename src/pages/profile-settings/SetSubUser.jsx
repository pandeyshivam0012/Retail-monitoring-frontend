import { useState } from 'react';
import { subuserData } from './mockData';
import { FiSearch, FiRefreshCw } from 'react-icons/fi';

const roles = ['NSH', 'GM', 'ASM'];

const SetSubuser = () => {
  const [activeRole, setActiveRole] = useState('NSH');
  const [selectedEmail, setSelectedEmail] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleRefresh = () => {
    setActiveRole('NSH');
    setSelectedEmail('');
    setSearchQuery('');
  };

  const filteredEmails = subuserData[activeRole].filter(email => 
    email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-152 mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#EEF3FF] text-sm outline-none"
          />
        </div>
        <FiRefreshCw 
          className="text-gray-400 cursor-pointer hover:text-gray-600 transition-colors" 
          onClick={handleRefresh}
          title="Reset all selections"
        />
      </div>


      <div className="flex gap-6">
        <div className="w-10 mt-6 space-y-6 text-sm">
          {roles.map(role => (
            <div
              key={role}
              onClick={() => {
                setActiveRole(role);
                setSelectedEmail('');
              }}
              className={`cursor-pointer ${
                activeRole === role
                  ? 'text-blue-600 font-medium border-l-2 border-blue-600 pl-2'
                  : 'text-gray-500'
              }`}
            >
              {role}
            </div>
          ))}
        </div>
        <div className="flex-1 bg-[#EEF3FF]  p-6">
          <div className="space-y-4">
            {filteredEmails.length > 0 ? (
              filteredEmails.map(email => (
                <label
                  key={email}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <input
                    type="radio"
                    checked={selectedEmail === email}
                    onChange={() => setSelectedEmail(email)}
                    className="accent-blue-600"
                  />
                  <span className="text-sm text-gray-700">{email}</span>
                </label>
              ))
            ) : (
              <div className="text-center text-gray-500 text-sm py-4">
                No results found
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-8">
        <button
          disabled={!selectedEmail}
          className="px-10 py-2 rounded-full bg-blue-600 text-white text-sm disabled:opacity-50 hover:bg-blue-700 transition-colors"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default SetSubuser;