import { LuRoute, LuClock, LuActivity } from '@/assets';

const KPICards = () => {
  const cards = [
    { icon: LuClock, value: '4.75', label: 'Operating Time %', bg: 'bg-blue-100', iconColor: 'text-blue-500' },
    { icon: LuActivity, value: '4.75', label: 'Beat Coverage %', bg: 'bg-purple-100', iconColor: 'text-purple-500' },
    { icon: LuClock, value: '1:55', label: 'Average Start Time', bg: 'bg-green-100', iconColor: 'text-green-500' },
    { icon: LuRoute, value: '0', label: 'Major Stoppages', bg: 'bg-rose-100', iconColor: 'text-rose-500' },
  ];

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
      {cards.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className='grid grid-cols-2 items-center bg-white rounded-lg shadow-sm py-3 h-24 px-5 gap-4 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:bg-gray-50'>
            <div
              className={`flex-center p-3 w-20 h-full rounded-xl ${item.bg} transition-colors duration-200 hover:brightness-95`}>
              <Icon className={`w-6 h-6 ${item.iconColor} transition-colors duration-200 group-hover:scale-110`} />
            </div>
            <div className='flex flex-col justify-start gap-2'>
              <div className='flex items-center gap-5'>
                <span className='text-2xl font-medium text-gray-900 transition-colors duration-200'>{item.value}</span>
                <span className='text-sm text-emerald-500 font-medium transition-colors duration-200'>Today</span>
              </div>
              <span className='text-sm text-gray-500 mt-0.5 transition-colors duration-200'>{item.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPICards;
