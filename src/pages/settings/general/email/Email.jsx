import { useState } from 'react';

const Email = () => {
  const [mode, setMode] = useState('SMTP');
  const [showVerify, setShowVerify] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-sm p-8 max-w-8xl  h-[35rem] flex flex-col">
      <div className="mb-6">
        <p className="text-xs text-gray-500 mb-2">User Status</p>
        <div className="flex gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={mode === 'SMTP'}
              onChange={() => setMode('SMTP')}
              className="accent-blue-600"
            />
            SMTP
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={mode === 'POST'}
              onChange={() => setMode('POST')}
              className="accent-blue-600"
            />
            POST
          </label>
        </div>
      </div>
      {mode === 'POST' && (
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          <div>
            <label className="label">Gateway Vendor<span className="text-red-500">*</span></label>
            <select className="input text-gray-500">
              <option>Select</option>
            </select>
          </div>

          <div>
            <label className="label">End URL<span className="text-red-500">*</span></label>
            <input className="input" defaultValue="https://api.sendgrid.com" />
          </div>

          <div>
            <label className="label">From Email Address<span className="text-red-500">*</span></label>
            <input className="input" placeholder="From Email Address" />
          </div>

          <div>
            <label className="label">API Key<span className="text-red-500">*</span></label>
            <input className="input" placeholder="API Key" />
          </div>

          <div className="col-span-2 flex items-center gap-2 mt-2">
            <span className="text-sm">Email Verification</span>
            <input type="checkbox" className="accent-blue-600" />
          </div>
        </div>
      )}


      {mode === 'SMTP' && (
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          <div>
            <label className="label">From Email Address<span className="text-red-500">*</span></label>
            <input className="input"  placeholder="notification@gentrax.in"/>
          </div>

          <div>
            <label className="label">Username<span className="text-red-500">*</span></label>
            <input className="input" placeholder="Username" />
          </div>

          <div>
            <label className="label">Password<span className="text-red-500">*</span></label>
            <input className="input" type="password" placeholder="*******" />
          </div>

          <div>
            <label className="label">Host<span className="text-red-500">*</span></label>
            <input className="input" placeholder="Host" />
          </div>

          <div>
            <label className="label">Outgoing port<span className="text-red-500">*</span></label>
            <input className="input" placeholder="Outgoing port" />
          </div>

          <div className="flex items-center gap-6 mt-6 text-sm ">
            <label className="flex items-center gap-2">
              SMTP Authentication
              <input type="checkbox" defaultChecked className="accent-blue-600" />
            </label>

            <label className="flex items-center gap-2">
              TLS Authentication
             <input type="checkbox" className="accent-blue-600" />
            </label>

            <label className="flex items-center gap-2">
              Email Verification
              <input type="checkbox" className="accent-blue-600" />
            </label>
          </div>
        </div>
      )}


      <div className="flex justify-center gap-4 mt-auto">
        <button
          onClick={() => setShowVerify(true)}
          className="px-7 py-2 rounded-full bg-blue-600 text-white text-sm hover:bg-blue-700"
        >
          Test configuration
        </button>

        <button
          disabled
          className="px-7 py-2 rounded-full bg-gray-200 text-gray-400 text-sm cursor-not-allowed"
        >
          Save
        </button>
      </div>

      {showVerify && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-[380px] p-6 relative">
            <button
              onClick={() => setShowVerify(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h4 className="text-sm font-semibold mb-4">
              Verify Email configuration
            </h4>

            <label className="label mb-1">Email</label>
            <input className="input w-full mb-3" placeholder="Enter Email" />

            <p className="text-xs text-blue-600 text-center mb-4 pb-[20px] border-b border-gray-200">
              We recommend you to verify your email configuration
            </p>

            <button className="w-full  py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Email;
