import { Bar } from 'react-chartjs-2';
import { FiDownload } from '@/assets';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title);

const chartColors = {
  'Operating Time %': { backgroundColor: '#4379EE80', borderColor: '#4379EE' },
  'Beat Coverage %': { backgroundColor: '#8886FF80', borderColor: '#8886FF' },
  'Average Start Time': { backgroundColor: '#53DB9680', borderColor: '#53DB96' },
  'Major Stoppages (Count)': { backgroundColor: '#FF987180', borderColor: '#FF9871' },
  'Operating Time 1 %': { backgroundColor: '#8A38F580', borderColor: '#8A38F5' },
  'Operating Time 2 %': { backgroundColor: '#56565680', borderColor: '#565656' },
};

const baseData = {
  labels: ['1-Jul', '2-Jul', '3-Jul', '4-Jul', '5-Jul', '6-Jul', '7-Jul'],
  datasets: [{ label: 'Value', data: [12, 19, 8, 15, 10, 7, 14], borderWidth: 1, maxBarThickness: 12 }],
};

const options = {
  responsive: true,
  plugins: { legend: { display: false }, title: { display: false }, tooltip: { enabled: true } },
  scales: {
    x: {
      grid: { display: false },
      title: { display: true, text: 'Day', color: '#64748b', font: { size: 13, weight: 'bold' } },
      ticks: { color: '#64748b', font: { size: 12 } },
    },
    y: { beginAtZero: true, title: { display: false }, ticks: { color: '#64748b', font: { size: 12 }, stepSize: 4 } },
  },
};

const KPIChart = ({ title }) => {
  const { backgroundColor, borderColor } = chartColors[title] || chartColors['Operating Time %'];

  const chartData = { ...baseData, datasets: baseData.datasets.map((ds) => ({ ...ds, backgroundColor, borderColor })) };

  const handleDownload = () => {
    console.log('Download chart:', title);
  };

  return (
    <div
      className='bg-white rounded-lg shadow-sm py-3 px-4 min-h-72 flex flex-col cursor-pointer transition-all duration-300 group
        hover:shadow-md hover:-translate-y-1 hover:bg-gray-50'>
      <div className='flex-between mb-4'>
        <div className='text-sm font-semibold text-[var(--black)] transition-colors duration-200'>{title}</div>
        <button
          className='p-2 rounded-md transition-all duration-200 text-gray-500 hover:bg-blue-100 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 active:scale-95'
          onClick={handleDownload}
          aria-label={`Download ${title} chart`}>
          <FiDownload className='w-5 h-5 transition-transform duration-200 group-hover:scale-110' />
        </button>
      </div>

      <div className='flex-1 flex items-center transition-opacity duration-300 group-hover:opacity-95'>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default KPIChart;
