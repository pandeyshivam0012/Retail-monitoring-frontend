import { useState } from 'react';
import { FiSearch, FiRefreshCw } from 'react-icons/fi';

const SelectField = ({ label, value = 'All' }) => (
  <div className="space-y-1">
    <label className="text-xs text-gray-500">{label}</label>
    <select className="w-full h-9 px-4 rounded-full border border-gray-200 bg-white text-sm focus:outline-none">
      <option>{value}</option>
    </select>
  </div>
);

const ReportsFilter = ({ onClose, onApply }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleRefresh = () => {
    setSearchQuery('');
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
      <div className="bg-white w-[420px] h-[620px] rounded-2xl shadow-lg relative flex flex-col overflow-hidden">

        <div className="flex items-center justify-between px-6 py-4">
          <h2 className="text-sm font-medium text-gray-700">Filter</h2>
          <button
            onClick={onClose}
            className="w-6 h-6 text-[10px] flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">

          <SelectField label="NSH" />
          <SelectField label="GM" />
          <SelectField label="State" />
          <SelectField label="RSM" />
          <SelectField label="ASM" />
          <SelectField label="SO" />
          <SelectField label="Vehicle Group" />
          <SelectField label="Vehicle Branch" />
          <SelectField label="Vehicle Model" />

          <div>
            <label className="text-xs text-gray-500 block mb-1">
              Duration Format
            </label>
            <div className="flex gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input type="radio" name="duration" defaultChecked />
                HH:MM
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="duration" />
                Decimal
              </label>
            </div>
          </div>

          <SelectField label="Date Selection" value="Today" />

          <div className="space-y-2">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />

              <input
                type="text"
                placeholder="Vehicle Selection"
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-9 pr-10 py-2 text-xs rounded-full bg-blue-50 focus:outline-none border border-transparent"
              />

              <button
                onClick={handleRefresh}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-blue-100 transition-colors"
                title="Clear search"
              >
                <FiRefreshCw className="text-gray-500 w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  SK Sharma
                </label>
                <span className="text-xs text-gray-400">7347420493</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  Nitesh
                </label>
                <span className="text-xs text-gray-400">4589458886</span>
              </div>
            </div>
          </div>
        </div>

  
        <div className="border-t border-gray-200 px-6 py-4 flex justify-center">
          <button
            onClick={onApply}
            className="px-12 py-2 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportsFilter;
