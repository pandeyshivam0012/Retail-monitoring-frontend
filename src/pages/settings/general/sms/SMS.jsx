import { useState } from 'react';

const Input = ({ label, placeholder }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <input
      placeholder={placeholder}
      className="px-4 py-3 rounded-full border border-gray-300 text-sm bg-gray-50 focus:border-gray-400 focus:ring-0 outline-none"
    />
  </div>
);

const Select = ({ label, options = [] }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-500">{label}</label>
    <select className="px-4 py-3 rounded-full border border-gray-300 text-sm bg-gray-50 focus:border-gray-400 focus:ring-0 outline-none">
      <option>Select</option>
      {options.map((op) => (
        <option key={op}>{op}</option>
      ))}
    </select>
  </div>
);

const SMS = () => {
  const [gatewayType, setGatewayType] = useState('GET');

  return (
    <div className="max-w-8xl mx-auto bg-white rounded-xl shadow p-6 h-[35rem] flex flex-col">

    
      <div className="flex-1 space-y-10 overflow-y-auto">

       
        <div>
          <label className="text-sm font-medium block mb-2 text-gray-500">
            Gateway Type
          </label>
          <div className="flex gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={gatewayType === 'GET'}
                onChange={() => setGatewayType('GET')}
              />
              GET
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={gatewayType === 'POST'}
                onChange={() => setGatewayType('POST')}
              />
              POST
            </label>
          </div>
        </div>

       
        {gatewayType === 'GET' && (
          <>
            <div className="grid grid-cols-2 gap-6">
              <Select
                label="SMS Gateway"
                options={['Gateway 1', 'Gateway 2']}
              />
              <Input
                label="SMS Gateway URL"
                placeholder="Enter SMS Gateway URL"
              />
            </div>

            <div className="text-xs text-gray-500 space-y-2">
              <p className="font-medium">Example</p>
              <p>
                http://exampleSMSURL.in/API/sms.php?
                username=username&password=password
                &from=senderid&to=(#to)&sms=(#msg)&type=1&(#tempid)
              </p>

              <p className="font-medium mt-3">Variables</p>
              <p>(#to) - Mobile Number</p>
              <p>(#msg) - Message</p>
              <p>(#tempid) - TemplateId</p>
            </div>
          </>
        )}

       
        {gatewayType === 'POST' && (
          <div className="grid grid-cols-2 gap-6">
            <Input label="API Key" placeholder="Enter API Key" />
            <Input label="IV Use" placeholder="Enter IV Use" />
            <Input
              label="Client Secret Key"
              placeholder="Enter Client Secret Key"
            />
            <Select
              label="Client Id"
              options={['Client 1', 'Client 2']}
            />
            <Input label="Customer Id" placeholder="Enter Customer Id" />
          </div>
        )}

      </div>

      <div className="flex justify-center mt-auto mb-[6px]">
        <button
          disabled
          className="px-10 py-2 rounded-full bg-gray-200 text-gray-500 cursor-not-allowed">
          Save
        </button>
      </div>

    </div>
  );
};

export default SMS;
