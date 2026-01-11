import { PuffLoader } from 'react-spinners';

const Loader = ({ size = 50, className = '' }) => {
  return (
    <div className={`flex-center ${className}`}>
      <PuffLoader color='#4379EE' size={size} aria-label='Loading' />
    </div>
  );
};

export default Loader;
