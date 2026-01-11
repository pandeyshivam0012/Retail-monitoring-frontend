const Select = ({ label, value }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <select className="px-4 py-2 rounded-full border text-sm bg-gray-50 border-gray-300">
      <option>{value}</option>
    </select>
  </div>
);

const RadioGroup = ({ label, options }) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <div className="flex gap-6">
      {options.map((opt) => (
        <label key={opt} className="flex items-center gap-2 text-sm">
          <input type="radio" defaultChecked={opt === options[0]} />
          {opt}
        </label>
      ))}
    </div>
  </div>
);

const CheckboxItem = ({ label }) => (
  <div className="flex justify-between items-center">
    <span className="text-[11px] text-black">
      {label}
    </span>
    <input type="checkbox" className="scale-90" />
  </div>
);

const UserSetting = () => {
  return (
    <div className="max-w-8xl mx-auto bg-white rounded-xl shadow p-6 space-y-6  h-[35rem]">
   
      <section>
        <h3 className="text-sm mb-4">
          Regional & Display Settings
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Select label="Time Zone" value="UTC+05:30 Kolkata" />
          <Select label="Date Format" value="DD/MM/YY" />
          <Select label="Time Format" value="12 - Hour" />
          <Select label="Week Start Day" value="Sunday" />
        </div>
      </section>


      <section>
        <h3 className="text-sm mb-3">
          User Access & Status Controls
        </h3>

        <div className="grid grid-cols-3 gap-6">
          <RadioGroup label="User Status" options={['Active', 'Inactive']} />
          <RadioGroup label="Web Access" options={['All', 'None', 'Specific']} />
          <RadioGroup
            label="Mobile Access"
            options={['All', 'None', 'Specific']}
          />
        </div>
         <div className="text-sm text-gray-500 mt-4">API Access Code</div>
        <div className="flex gap-4">
          <input
            placeholder="API Access Code"
            className="flex-1 px-4 py-2 rounded-full border bg-gray-100 text-sm border-gray-300"
            disabled
          />
          <button className="px-6 py-2 rounded-full bg-blue-600 text-white text-sm">
            Generate Access Code
          </button>
        </div>
      </section>


      <section className="space-y-0.5">
        {[
          'NSH Expire',
          'Password Change Policy',
          'Password History',
          'Show Vehicle Name On Report',
          'Show Watermark',
          'Smooth Live Tracking',
        ].map((item) => (
          <CheckboxItem key={item} label={item} />
        ))}
      </section>


      <div className="flex justify-center ">
        <button
          disabled
          className="px-10 py-2 rounded-full bg-gray-200 text-gray-500"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default UserSetting;
