import { useState } from 'react';

const TravelSummaryTable = () => {
  const [users] = useState([
    {
      asm: 'Ashish',
      so: 'Abhijit',
      vehicle: 'Ram Store-Vikram(D)',
      driver: '-',
      imei: '5234',
      odometer: 'Sonari-565.3',
      distance: '32.2',
      duration: '21:07',
      work: '02:25-2 days',
      stoppage: '21:07',
      idle: '12',
      speed: 'AVG-25, MAX-27',
      breakdown: 'Running-01:11, Idle-05:02',
    },
    {
      asm: 'Rakesh',
      so: 'Abhijit',
      vehicle: 'Ram Store-Vikram(D)',
      driver: '-',
      imei: '5230',
      odometer: 'Sonari-563.3',
      distance: '32.2',
      duration: '21:07',
      work: '02:25-2 days',
      stoppage: '21:07',
      idle: '7',
      speed: 'AVG-25, MAX-27',
      breakdown: 'Running-01:11, Idle-05:02',
    },
    {
      asm: 'Mohan',
      so: 'Abhijit',
      vehicle: 'Ram Store-Vikram(D)',
      driver: '-',
      imei: '7837',
      odometer: 'Sonari-562.3',
      distance: '32.2',
      duration: '21:07',
      work: '02:25-2 days',
      stoppage: '21:07',
      idle: '14',
      speed: 'AVG-25, MAX-27',
      breakdown: 'Running-01:11, Idle-05:02',
    },
  ]);

  const gridCols =
    'grid-cols-[1.2fr_1.2fr_2.2fr_0.8fr_1fr_1.6fr_0.8fr_0.9fr_1.4fr_1fr_1fr_1.5fr_2.2fr]';

  return (
    <div className="w-full ">
      <div className="bg-white border border-gray-200 overflow-hidden">
        <div className="px-6 py-2 bg-gray-200 border-b border-gray-200">
          <div
            className={`grid ${gridCols} gap-4 text-xs font-medium text-black`}
          >
            <span>ASM</span>
            <span>SO</span>
            <span>Vehicle Info</span>
            <span>Driver</span>
            <span>IMEI No.</span>
            <span>Odometer</span>
            <span>Distance</span>
            <span>Duration</span>
            <span>Work</span>
            <span>Stoppage</span>
            <span>No. of Idle</span>
            <span>Speed</span>
            <span>Time Breakdown</span>
          </div>
        </div>

        
        <div className="min-h-[520px] bg-white">
          {users.map((user, index) => (
            <div
              key={index}
              className={`grid ${gridCols} gap-4 px-6 py-3 border-b border-gray-200 text-xs text-black`}
            >
              <span>{user.asm}</span>
              <span>{user.so}</span>
              <span className="truncate">{user.vehicle}</span>
              <span>{user.driver}</span>
              <span>{user.imei}</span>
              <span>{user.odometer}</span>
              <span>{user.distance}</span>
              <span>{user.duration}</span>
              <span>{user.work}</span>
              <span>{user.stoppage}</span>
              <span>{user.idle}</span>
              <span>{user.speed}</span>
              <span className="truncate">{user.breakdown}</span>
            </div>
          ))}
        </div>

        
        <div className="flex items-center justify-between px-6 py-4 text-xs text-gray-500 border-t border-gray-200">
          <span>1 – 3 of 40 items</span>
          <div className="flex gap-4">
            <button className="px-8 py-2 rounded-full bg-blue-500 text-white font-medium">
              CSV
            </button>
            <button className="px-8 py-2 rounded-full bg-blue-500 text-white font-medium">
              XLS
            </button>
            <button className="px-8 py-2 rounded-full bg-blue-500 text-white font-medium">
              PDF
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TravelSummaryTable;
