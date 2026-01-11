import { Outlet } from 'react-router';
import Sidebar from '@/components/Sidebar';

export const PublicLayout = () => {
  return (
    <div className='min-h-screen flex-center bg-white'>
      <Outlet />
    </div>
  );
};

export const DashboardLayout = () => {
  return (
    <div className='flex h-screen'>
      <Sidebar />
      <div className='flex-1 flex flex-col overflow-hidden'>
        <main className='flex-1 bg-[var(--body-light)] overflow-auto'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
