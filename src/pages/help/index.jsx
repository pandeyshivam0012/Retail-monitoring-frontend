import { Topbar, NoContent, Loader } from '@/components';

const Help = () => {
  const hasData = false;
  const isLoading = false;

  return (
    <div>
      <Topbar title='Help' />
      <div className='flex-1 flex-center min-h-[calc(100vh-64px)]'>
        {isLoading ? (
          <Loader size={60} className='w-full h-full' />
        ) : !hasData ? (
          <NoContent />
        ) : (
          <div className='flex-center w-full h-full'>Data goes here</div>
        )}
      </div>
    </div>
  );
};

export default Help;
