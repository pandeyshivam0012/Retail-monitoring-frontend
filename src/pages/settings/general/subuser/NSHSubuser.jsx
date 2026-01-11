import { useState } from 'react';
import AddSubuserModal from './AddSubuserModal';

const NSHSubuser = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow p-6 relative h-[35rem]">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-semibold">NSH Subuser</h2>

        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-medium"
        >
          Add New +
        </button>
      </div>

      <div className="grid grid-cols-6 text-xs text-gray-500 bg-gray-100 px-4 py-3 rounded">
        <span>User Name</span>
        <span>Group Name</span>
        <span>Email</span>
        <span>Contact Number</span>
        <span>User Time Zone</span>
        <span className="text-right">Actions</span>
      </div>

      <div className="flex flex-col items-center justify-center h-[350px] text-center">
        <img
          src="/src/assets/content.png"
          alt="No data"
          className="w-48 mb-4"
        />
        <p className="text-xl font-semibold text-black">No Data to Display</p>
        <p className="text-xs text-gray-500 mt-1">
          It looks like your dashboard is currently empty.
          Add data through “Add New+” option.
        </p>
      </div>

      
      {open && <AddSubuserModal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default NSHSubuser;
