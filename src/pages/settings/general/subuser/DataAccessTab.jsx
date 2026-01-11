const SelectField = ({ label, value = 'Select' }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <select className="px-4 py-2 rounded-full border bg-gray-50 text-sm text-gray-600 border-gray-300">
      <option>{value}</option>
    </select>
  </div>
);

const DataAccessTab = () => {
  return (
    <div className="flex flex-col h-full">
    
      <div className="px-6 py-6 space-y-5 flex-1">
        <SelectField label="ASM" />
        <SelectField label="SO" />
        <SelectField label="Vehicle" />
        <SelectField label="Language" value="English" />

        <div className="flex items-center gap-2 pt-2">
          
          <span className="text-sm text-gray-700">
            Show Cover Page On Download
          </span>
          <input
            type="checkbox"
            defaultChecked
            className="accent-blue-600"
          />
        </div>
      </div>

     
      <div className="border-t border-gray-200 py-5 flex justify-center">
        <button className="px-12 py-2 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700">
          Apply
        </button>
      </div>
    </div>
  );
};

export default DataAccessTab;
