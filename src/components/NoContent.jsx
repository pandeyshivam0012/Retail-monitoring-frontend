import { Content } from '@/assets';

const NoContent = () => (
  <div className='flex-center flex-col text-center h-full w-full'>
    <img src={Content} alt='No Content' className='w-80 h-56 mb-6' />
    <h2 className='text-2xl font-bold text-[var(--body)]'>No Data to Display</h2>
    <p className='text-[var(--body)] mt-4 text-sm max-w-lg'>
      It looks like your dashboard is currently empty. Try selecting filter options to load the data you need.
    </p>
  </div>
);

export default NoContent;
