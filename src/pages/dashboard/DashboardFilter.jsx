import React from 'react';
import { Bar } from 'react-chartjs-2';
import { FiDownload } from 'react-icons/fi';  

const DashboardFilter = ({ onClose, onApply }) => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <div className="bg-white w-[450px] h-[600px] rounded-2xl shadow-lg relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-lg font-semilight text-gray-700">Filter</h2>
          <button
            onClick={onClose}
            className="w-6 h-6 text-[10px] flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>
        <div className="px-6 py-3 space-y-2 text-gray-600">
          <div className="space-y-1">
            <label className="text-sm text-gray-500">Dashboard For</label>
            <select className="w-full h-9 px-4 rounded-full border border-gray-200 focus:outline-none">
              <option>SO</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-500">Position Code</label>
            <select className="w-full h-9 px-4 rounded-full border border-gray-200 focus:outline-none">
              <option>236738</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-500">User Name</label>
            <input
              disabled
              value="Dummy-name"
              className="w-full h-9 px-4 rounded-full bg-gray-100 text-gray-400 cursor-not-allowed"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-500">Email ID</label>
            <input
              disabled
              value="test@gmail.com"
              className="w-full h-9 px-4 rounded-full bg-gray-100 text-gray-400 cursor-not-allowed"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-500">Date Selection</label>
            <select className="w-full h-9 px-4 rounded-full border border-gray-200 focus:outline-none">
              <option>This Week</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-500">View</label>
            <select className="w-full h-9 px-4 rounded-full border border-gray-200 focus:outline-none">
              <option>Day Wise</option>
            </select>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-center mt-10">
          <button
            onClick={onApply}
            className="w-30 h-8 rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
          >
            Apply
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default DashboardFilter;
