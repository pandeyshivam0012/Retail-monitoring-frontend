const Input = ({ label, value, placeholder, disabled }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <input
      value={value}
      placeholder={placeholder}
      disabled={disabled}
      className="px-4 py-2 rounded-full border-gray-300 border text-sm bg-gray-50 disabled:text-gray-700"
    />
  </div>
);

const MyAccount = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6 space-y-8">
      <section>
        <h3 className="text-sm font-semibold mb-4">
          Company & Location Details
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Country" value="India" disabled />
          <Input label="State" value="Uttar Pradesh" disabled />
          <Input label="City" value="Meerut" disabled />
          <Input label="Zip Code" value="0" disabled />
          <Input label="Street 1" placeholder="Street 1" />
          <Input label="Street 2" placeholder="Street 2" />
          <Input label="Internet Address" placeholder="i.e. website URL" />
          <Input label="Street 2" placeholder="Street 2" />
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold mb-4">
          Company Credentials
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Short Name"
            value="Generic Business Solutions P Ltd"
            disabled
          />
          <div>
            <Input
              label="User Name"
              value="anurag.tripathi@dsgroup.com"
              disabled
            />
            <button className="text-xs text-blue-600 mt-1">
              Change Password?
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Enable Security Pin <span className="text-gray-400 text-xs">(optional)</span>
          </h3>
          <input type="checkbox" className="w-4 h-4" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <Input label="Security Pin" value="12345" />
          <Input label="Retype Security Pin" value="12345" />
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold mb-4">
          Contact Information
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Password Recovery Email" value="business@gentrax.in" />
          <Input label="Contact Person" />
          <Input label="Help Desk Telephone Number" />
          <Input label="Help Desk Email" value="help23@gmail.com" />
          <Input label="Mobile Number" value="+91 00 0000 000" />
          <Input label="WhatsApp Contact Number" value="+91 00 0000 000" />
          <Input label="Fax Number" />
        </div>
      </section>
      <section>
        <h3 className="text-sm font-semibold mb-4">
          Compliance & Legal Info
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <Input label="GSTIN" />
          <Input label="PAN No." />
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold mb-4">Miscellaneous</h3>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Welcome Message" />
          <Input label="Data Storage (in days)" value="90" />
        </div>
      </section>

      <div className="flex justify-center pt-4">
        <button
          disabled
          className="px-10 py-2 rounded-full bg-gray-200 text-gray-500 cursor-not-allowed"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default MyAccount;
