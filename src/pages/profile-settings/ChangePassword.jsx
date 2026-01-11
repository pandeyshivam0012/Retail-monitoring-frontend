import React, { useState } from 'react';
import { FiLock, FiRefreshCw } from 'react-icons/fi';

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    retypePassword: ''
  });

  const handleRefresh = () => {
    setFormData({
      oldPassword: '',
      newPassword: '',
      retypePassword: ''
    });
    console.log('Form refreshed - all fields cleared');
  };


  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };


  const isChangeButtonEnabled = () => {
    return (
      formData.oldPassword.trim() !== '' &&
      formData.newPassword.trim() !== '' &&
      formData.retypePassword.trim() !== '' &&
      formData.newPassword === formData.retypePassword
    );
  };

  const handleSubmit = () => {
    if (isChangeButtonEnabled()) {
      console.log('Changing password...', formData);
      alert('Password changed successfully!');
      handleRefresh(); 
    }
  };

  return (
    <div className="w-120 mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-600">
          Change Password
        </h3>
        <button
          onClick={handleRefresh}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
          title="Refresh/Clear Form"
        >
          <FiRefreshCw className="text-gray-700 w-3 h-3" />
        </button>
      </div>
      <div className="space-y-4">
        {[
          { key: 'oldPassword', label: 'Old Password' },
          { key: 'newPassword', label: 'New Password' },
          { key: 'retypePassword', label: 'Retype Password' }
        ].map(({ key, label }) => (
          <div key={key} className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder={label}
              value={formData[key]}
              onChange={(e) => handleInputChange(key, e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:border-blue-500"
            />
          </div>
        ))}
      </div>
      {formData.newPassword && formData.retypePassword && formData.newPassword !== formData.retypePassword && (
        <p className="text-red-500 text-sm mt-2 text-center">
          New passwords don't match
        </p>
      )}
      <div className="flex justify-center pt-6">
        <button
          onClick={handleSubmit}
          disabled={!isChangeButtonEnabled()}
          className={`px-8 py-3 rounded-full transition-colors ${
            isChangeButtonEnabled()
              ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Change Password
        </button>
      </div>
    </div>
  );
};

export default ChangePassword;