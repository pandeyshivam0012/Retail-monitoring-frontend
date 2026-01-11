import { useState } from 'react';
import { FiEye } from 'react-icons/fi';
import { HiOutlineShare } from 'react-icons/hi';

const NSH = () => {
  const [users] = useState([
    {
      shortName: 'Generic Business Solutions P Ltd',
      userName: 'anurag.tripathi@dsgroup.com',
      application: 'Gentrax',
      userGroup: 'Generic Business Solutions P Ltd',
      mobile: '8758758886',
      lastLogin: '22-07-2025 12:20 PM',
      timeZone: 'Asia/Kolkata',
      payment: '-',
    },
  ]);

  return (
    <div className="h-full w-full  px-3">
      <div className="shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-4 py-3">
          <div className="grid grid-cols-[2.5fr_2.5fr_1fr_1fr_1.5fr_2.5fr_1.5fr_2fr_2fr_1fr] gap-4 text-xs font-semibold text-gray-600">
            <span>Short Name</span>
            <span>User Name</span>
            <span>Password</span>
            <span>Share</span>
            <span>Application</span>
            <span>User Group</span>
            <span>Mobile No</span>
            <span>Last Login</span>
            <span>User Time Zone</span>
            <span>Payment</span>
          </div>
        </div>
        <div className="min-h-[545px] bg-white border-t border-gray-200">
          {users.map((user, index) => (
            <div
              key={index}
              className="grid grid-cols-[2.5fr_2.5fr_1fr_1fr_1.5fr_2.5fr_1.5fr_2fr_2fr_1fr] gap-4 px-4 py-4 border-b border-gray-200 text-sm text-gray-700 items-center"
            >
              <span className="truncate">{user.shortName}</span>
              <span className="truncate">{user.userName}</span>
              <button className="flex justify-center text-gray-500 hover:text-gray-700">
                <FiEye size={16} />
              </button>
              <button className="flex justify-center text-gray-500 hover:text-gray-700">
                <HiOutlineShare size={18} />
              </button>

              <span>{user.application}</span>
              <span className="truncate">{user.userGroup}</span>
              <span>{user.mobile}</span>
              <span>{user.lastLogin}</span>
              <span>{user.timeZone}</span>
              <span>{user.payment}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-600 bg-white border-t border-gray-200">
          <span>1 – 3 of 40 items</span>

          <button className="bg-[#3B6FF5] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#2F5DE0]">
            Download XLS
          </button>
        </div>
      </div>
    </div>
  );
};

export default NSH;
