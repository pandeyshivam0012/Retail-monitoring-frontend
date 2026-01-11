import { Link, useLocation } from 'react-router';
import { AppLogo, LuMapPinned, LuSettings, MdOutlineDashboardCustomize } from '@/assets';
import { HiOutlinePresentationChartBar, IoNotificationsOutline, IoAlertCircleOutline } from '@/assets';

const navItems = [
  { icon: MdOutlineDashboardCustomize, label: 'Dashboard', to: '/', section: 'main' },
  { icon: LuMapPinned, label: 'Tracking', to: '/tracking', section: 'main' },
  { icon: HiOutlinePresentationChartBar, label: 'Reports', to: '/reports', section: 'main' },
  { icon: IoNotificationsOutline, label: 'Alerts', to: '/alerts', section: 'bottom' },
  { icon: LuSettings, label: 'Settings', to: '/settings', section: 'bottom' },
  { icon: IoAlertCircleOutline, label: 'Help', to: '/help', section: 'bottom' },
];

const SidebarLink = ({ to, icon: Icon, label, isActive, state}) => (
  <Link
    to={to}
    className={`flex flex-col items-center cursor-pointer group transition-colors 
      ${isActive ? 'text-[var(--primary)]' : ''}`}>
    <Icon className='w-6 h-6 mx-auto mb-1' />
    <span className={`text-xs mt-1 group-hover:text-[var(--body)] ${isActive ? 'font-semibold' : ''}`}>{label}</span>
  </Link>
);

const Sidebar = () => {
  const location = useLocation();

  const isActive = (to) => (to === '/' ? location.pathname === '/' : location.pathname.startsWith(to));

  const mainNav = navItems.filter((item) => item.section === 'main');
  const bottomNav = navItems.filter((item) => item.section === 'bottom');

  return (
    <aside className='w-24 bg-white text-[var(--muted-strong)] flex-between flex-col py-6 h-screen flex-shrink-0'>
      <img src={AppLogo} alt='Gentrax' className='w-20 h-6 mx-auto cursor-pointer' />

      <nav className='flex-1 flex flex-col items-center w-full gap-y-6 mt-10'>
        {mainNav.map((item) => (
          <SidebarLink key={item.to} to={item.to} icon={item.icon} label={item.label} isActive={isActive(item.to)} />
        ))}

        <div className='w-full border-t border-[var(--border)] my-2' />

        {bottomNav.map((item) => (
          <SidebarLink key={item.to} to={item.to} icon={item.icon} label={item.label} isActive={isActive(item.to)} />
        ))}
      </nav>

      <div className='w-full border-t border-[var(--border)] mb-6' />

      <Link to="/profile-settings">
        <img
          src="https://i.pravatar.cc/100"
          alt="User Avatar"
          className="w-14 h-14 rounded-full border-2 border-white object-cover cursor-pointer hover:opacity-90 transition"
        />
      </Link>

    </aside>
  );
};

export default Sidebar;
