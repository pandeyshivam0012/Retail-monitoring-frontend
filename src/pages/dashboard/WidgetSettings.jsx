import { useState } from 'react';
import { IoClose } from 'react-icons/io5';

const ALL_WIDGETS = [
  'Operating Time %',
  'Beat Coverage %',
  'Utilization %',
  'Major Stoppages (Count)',
  'Average Start Time',
  'Average End Time',
  'Route Deviation (Count)',
];

const WidgetSettings = ({ selected, onApply, onClose }) => {
  const [checked, setChecked] = useState(selected);

  const toggle = (name) => {
    setChecked((prev) =>
      prev.includes(name)
        ? prev.filter((i) => i !== name)
        : [...prev, name]
    );
  };

  const toggleAll = () => {
    setChecked(
      checked.length === ALL_WIDGETS.length ? [] : ALL_WIDGETS
    );
  }; 

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white w-[450px] rounded-lg shadow-xl">
        <div className="flex justify-between items-center px-5 py-3.5">
          <h3 className="text-[15px] font-semibold text-gray-700">Widget Setting (Rickshaw)</h3>
          <button
            onClick={onClose}
            className="w-5 h-5 text-[9px] flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>
        <div className="px-5 pt-1">
          <div className="flex items-center justify-between py-2">
            <input
              type="checkbox"
              className="w-4 h-4 accent-blue-500 cursor-pointer"
              checked={checked.length === ALL_WIDGETS.length}
              onChange={toggleAll}
            />
            <span className="text-[14px] text-gray-800">Select All</span>
          </div>
          <div className="border-b border-gray-200 mb-2"></div>
          <div className="space-y-[2px]">
            {ALL_WIDGETS.map((item) => (
              <div key={item} className="flex items-center justify-between py-1.5">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                  checked={checked.includes(item)}
                  onChange={() => toggle(item)}
                />
                <span className="text-[14px] text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-gray-200 px-5 py-4">
          <div className="flex justify-center">
            <button
              onClick={() => onApply(checked)}
              className="px-8 py-2 bg-blue-500 hover:bg-blue-600 text-white text-[14px] font-medium rounded-full transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default WidgetSettings;