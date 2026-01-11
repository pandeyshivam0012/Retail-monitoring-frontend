const SelectField = ({ label, value }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <select className="px-4 py-2 rounded-full border bg-gray-50 text-sm text-gray-600 border-gray-300">
      <option>{value}</option>
    </select>
  </div>
);

const AuthenticationTab = () => {
  return (
    <div className="flex flex-col h-full">

   
      <div className="px-6 py-6 space-y-6 flex-1">

        <SelectField
          label="Authentication Required For"
          value="User Login"
        />

        <div>
          <label className="text-xs text-gray-500 block mb-2">
            Provide Verification Medium
          </label>

          <div className="flex gap-6 text-sm text-gray-700">
            {['SMS', 'Email', 'Both', '2FA'].map(option => (
              <label
                key={option}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="verification"
                  defaultChecked={option === 'SMS'}
                  className="accent-blue-600"
                />
                {option}
              </label>
            ))}
          </div>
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

export default AuthenticationTab;
