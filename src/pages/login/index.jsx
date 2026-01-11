import LoginForm from './LoginForm';
import { LoginBG, LoginArr, Logo } from '@/assets';

const Login = () => {
  return (
    <div className='w-full h-screen grid grid-cols-12'>
      <div
        className='col-span-7 bg-cover bg-center flex-center flex-col relative text-white'
        style={{ backgroundImage: `url(${LoginBG})` }}>
        <div className='text-start space-y-2'>
          <img src={Logo} alt='Gentrax' className='w-56 h-20 mb-4' />
          <div className='text-2xl font-medium'>Fuel your efficiency with the power of Technology.</div>
          <div>Monitor your fleet, assets, or vehicles in real-time with precision and ease.</div>
        </div>
        <div className='absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm opacity-80'>
          Generic Business Solutions Pvt Ltd © All rights reserved
        </div>

        <div className='absolute bottom-0 left-0 z-10'>
          <img src={LoginArr} alt='Login Illustration' className='w-[32rem] h-48' />
        </div>
      </div>

      <div className='col-span-5 flex-center p-8'>
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
