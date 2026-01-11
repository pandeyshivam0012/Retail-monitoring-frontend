const SelectField = ({ label, value = 'Select' }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <select className="px-4 py-2 rounded-full border bg-gray-50 text-sm text-gray-600 border-gray-300">
      <option>{value}</option>
    </select>
  </div>
);

const RadioGroup = ({ label, options, defaultValue }) => (
  <div>
    <label className="text-xs text-gray-500 block mb-2">{label}</label>
    <div className="flex gap-6 text-sm text-gray-700">
      {options.map(opt => (
        <label key={opt} className="flex items-center gap-2">
          <input
            type="radio"
            name={label}
            defaultChecked={opt === defaultValue}
            className="accent-blue-600"
          />
          {opt}
        </label>
      ))}
    </div>
  </div>
);

const CheckboxItem = ({ label, checked }) => (
  <label className="flex items-center gap-2 text-sm text-gray-700">
    <input
      type="checkbox"
      defaultChecked={checked}
      className="accent-blue-600"
    />
    {label}
  </label>
);

const UserSettingTab = () => {
  return (
    <div className="flex flex-col h-full">


      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

        <SelectField label="Time Zone" />
        <SelectField label="Date Format" value="DD/MM/YYYY" />
        <SelectField label="Time Format" />
        <SelectField label="Week Start Day" value="Sunday" />
        <SelectField label="Set Startup Screen" />

        <RadioGroup
          label="User Status"
          options={['Active', 'Inactive']}
          defaultValue="Active"
        />

        <RadioGroup
          label="Show Default Filter Option"
          options={['On', 'Off']}
          defaultValue="On"
        />

        <CheckboxItem label="Vehicle With Path" />
        <CheckboxItem label="Restrict Change Password" />
        <CheckboxItem label="Forcefully First Login Password Change" checked />
        <CheckboxItem label="Immobilization" />

        <div>
          <label className="text-xs text-gray-500 block mb-2">
            Door
          </label>
          <div className="flex flex-wrap gap-6">
            <CheckboxItem label="Notification Web" checked />
            <CheckboxItem label="Notification Mobile" />
          </div>
        </div>

        <RadioGroup
          label="Web Access"
          options={['All', 'None', 'Specific']}
          defaultValue="All"
        />

        <RadioGroup
          label="Mobile Access"
          options={['All', 'None', 'Specific']}
          defaultValue="None"
        />

        <CheckboxItem label="Single Mode Login" />
        <CheckboxItem label="Change User Name and Short Name" />

        <div>
          <label className="text-xs text-gray-500 block mb-2">
            Vehicle List Settings
          </label>
          <div className="flex flex-wrap gap-6">
            <CheckboxItem label="Vehicle Tooltip Settings" />
            <CheckboxItem label="CRM" />
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-500 block mb-2">
            AI ChatBot
          </label>
          <div className="flex flex-wrap gap-6">
            <CheckboxItem label="SOS Acknowledgement" />
            <CheckboxItem label="Upload Vehicle Logo" />
          </div>
        </div>

      </div>

      <div className="border-t border-gray-200 py-4 flex justify-center">
        <button className="px-12 py-2 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700">
          Apply
        </button>
      </div>
    </div>
  );
};

export default UserSettingTab;
