const TravelDetails = () => {
  return (
    <div className="bg-gray-200 px-3">
    <div className="flex flex-col h-[calc(100vh-120px)] bg-white">

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-gray-700">
          <thead className="bg-gray-200 text-xs text-gray-500 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Vehicle</th>
              <th className="px-4 py-3 text-left font-medium">Date</th>
              <th className="px-4 py-3 text-left font-medium">Time</th>
              <th className="px-4 py-3 text-left font-medium">IGN</th>
              <th className="px-4 py-3 text-left font-medium">Battery%</th>
              <th className="px-4 py-3 text-left font-medium">External Voltage</th>
              <th className="px-4 py-3 text-left font-medium">Location</th>
              <th className="px-4 py-3 text-left font-medium">Last Distance (m)</th>
              <th className="px-4 py-3 text-left font-medium">Latitude</th>
              <th className="px-4 py-3 text-left font-medium">Longitude</th>
              <th className="px-4 py-3 text-left font-medium">No. of Satellite</th>
            </tr>
          </thead>

          <tbody className="text-[10px]">
            <tr className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">
                BARUAH BROTHERS
              </td>
              <td className="px-4 py-3">21-07-2025</td>
              <td className="px-4 py-3">00:15:29</td>
              <td className="px-4 py-3 text-green-600 font-semibold">
                ∞
              </td>
              <td className="px-4 py-3">0</td>
              <td className="px-4 py-3">12.479</td>
              <td className="px-4 py-3 max-w-[220px] truncate">
                Shanti Ashram, Kokilamukh
              </td>
              <td className="px-4 py-3">0</td>
              <td className="px-4 py-3">26.825391</td>
              <td className="px-4 py-3">26.825391</td>
              <td className="px-4 py-3">0</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-auto flex items-center justify-between border-t px-6 py-3 text-sm text-gray-500 border-gray-200 ">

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

export default TravelDetails;
