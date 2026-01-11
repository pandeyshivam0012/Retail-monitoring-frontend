import { Content } from '@/assets';
import { Link } from 'react-router';

const NotFound = () => {
  return (
    <div className='flex-center flex-col text-center h-full w-full'>
      <img src={Content} alt='No Content' className='w-80 h-56 mb-6' />
      <h2 className='text-2xl font-bold text-[var(--body)]'>Page Not Found</h2>
      <p className='text-[var(--body)] mt-4 text-sm max-w-lg'>
        The page you are looking for does not exist. Please check the URL or go back to the home page.
      </p>
      <Link to='/' className='text-[var(--primary)] mt-4 text-sm'>
        Go to Home
      </Link>
    </div>
  );
};

export default NotFound;
