const TravelDaily = () => {
  return (
    <div className="bg-gray-200 px-3">
    <div className="flex flex-col h-[calc(100vh-120px)] bg-white">

      <div className="overflow-x-auto">
        <table className="w-full text-gray-700">
          <thead className="bg-gray-200 text-[11px] text-gray-500 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Date</th>
              <th className="px-4 py-3 text-left font-medium">Day</th>
              <th className="px-4 py-3 text-left font-medium">Driver</th>
              <th className="px-4 py-3 text-left font-medium">Ignition</th>
              <th className="px-4 py-3 text-left font-medium">Odometer</th>
              <th className="px-4 py-3 text-left font-medium">Duration</th>
              <th className="px-4 py-3 text-left font-medium">Speed</th>
              <th className="px-4 py-3 text-left font-medium">Cost</th>
              <th className="px-4 py-3 text-left font-medium">Alerts</th>
              <th className="px-4 py-3 text-left font-medium">Time Breakdown</th>
            </tr>
          </thead>

          <tbody className="text-[10px]">
            <tr className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="px-4 py-3">21-07-2025</td>
              <td className="px-4 py-3">Tuesday</td>
              <td className="px-4 py-3">-</td>

              <td className="px-4 py-3 leading-4">
                <div className="text-gray-800">
                  ON- 22-07-2025 12:15 AM
                </div>
                <div className="text-gray-500">
                  OFF- 22-07-2025 12:20 PM
                </div>
              </td>

              <td className="px-4 py-3">Sonari-565.3</td>
              <td className="px-4 py-3">21:07</td>
              <td className="px-4 py-3">AVG-25, MAX-27</td>
              <td className="px-4 py-3">
                Distance-NA, Duration-NA
              </td>
              <td className="px-4 py-3">
                Alert-0, Overspeed-0
              </td>
              <td className="px-4 py-3">
                Running-01:11, Idle-05:02, Stop-0
              </td>
            </tr>
          </tbody>
        </table>
      </div>


      <div className="mt-auto flex items-center justify-between border-t border-gray-200 px-6 py-3 text-[11px] text-gray-500">

        <div className="flex items-center gap-2">
          <span>1 – 3 of 40 items</span>
          <button className="px-2 hover:text-blue-600">{'<'}</button>
          <button className="px-2 hover:text-blue-600">{'>'}</button>
        </div>

        <div className="flex gap-3">
          <button className="px-8 py-2 rounded-full bg-blue-500 text-white text-xs hover:bg-blue-600 transition active:scale-95">
            CSV
          </button>
          <button className="px-8 py-2 rounded-full bg-blue-500 text-white text-xs hover:bg-blue-600 transition active:scale-95">
            XLS
          </button>
          <button className="px-8 py-2 rounded-full bg-blue-500 text-white text-xs hover:bg-blue-600 transition active:scale-95">
            PDF
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default TravelDaily;
