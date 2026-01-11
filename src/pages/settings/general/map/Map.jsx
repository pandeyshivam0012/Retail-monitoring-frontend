import { useState } from 'react';
import { FiEdit2 } from 'react-icons/fi';
import { RiDeleteBin6Line } from 'react-icons/ri';

const Map = () => {
  const [rows, setRows] = useState([]);

  const handleAddNew = () => {
    setRows(prev => [
      ...prev,
      {
        map: '',
        webKey: '',
        mobileKey: '',
        projectId: '',
        default: true, 
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  const handleDelete = index => {
    setRows(rows.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 h-[35rem] flex flex-col">

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold">Map</h2>

        <button
          onClick={handleAddNew}
          className="bg-blue-600 text-white text-xs px-4 py-2 rounded-full hover:bg-blue-700"
        >
          Add New +
        </button>
      </div>

     
      <div className="grid grid-cols-6 text-sm text-gray-500 bg-gray-100 px-4 py-2 rounded">
        <span>Map <span className="text-red-500">*</span></span>
        <span>Web Map Key <span className="text-red-500">*</span></span>
        <span>Mobile Map Key</span>
        <span>Map Project Id</span>
        <span>Default</span>
        <span>Actions</span>
      </div>

      <div className="flex-1">
        {rows.length === 0 ? (
          
          <div className="h-full flex flex-col items-center justify-center text-center">
            <img
              src="/src/assets/content.png"
              alt="No Data"
              className="w-48 mb-4 opacity-90"
            />
            <p className="text-xl font-semibold text-black">
              No Data to Display
            </p>
            <p className="text-xs text-black mt-1 max-w-xs">
              It looks like your dashboard is currently empty. Add data through
              "Add New+" option.
            </p>
          </div>
        ) : (
        
          rows.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-6 px-0 text-sm items-center"
            >
              <select
                className="input-sm"
                value={row.map}
                onChange={e => handleChange(index, 'map', e.target.value)}
              >
                <option value="">Select</option>
                <option value="Google">Google</option>
                <option value="Mapbox">Mapbox</option>
              </select>

              <input
                className="input-sm"
                value={row.webKey}
                onChange={e => handleChange(index, 'webKey', e.target.value)}
              />

              <input
                className="input-sm"
                value={row.mobileKey}
                onChange={e => handleChange(index, 'mobileKey', e.target.value)}
              />

              <input
                className="input-sm"
                value={row.projectId}
                onChange={e => handleChange(index, 'projectId', e.target.value)}
              />

              <input
                type="checkbox"
                checked={row.default}
                onChange={e =>
                  handleChange(index, 'default', e.target.checked)
                }
                className="accent-blue-600"
              />

              <div className="flex gap-4">
                <FiEdit2 className="cursor-pointer text-blue-600" />
                <RiDeleteBin6Line
                  className="cursor-pointer text-red-500"
                  onClick={() => handleDelete(index)}
                />
              </div>
            </div>
          ))
        )}
      </div>

      {rows.length > 0 && (
        <div className="flex justify-center mt-6">
          <button
            className="px-12 py-2 rounded-full text-sm bg-blue-600 text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
};

export default Map;
