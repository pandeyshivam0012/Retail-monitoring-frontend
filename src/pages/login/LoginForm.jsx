import { useFormik } from 'formik';
import { Loader } from '@/components';
import { useNavigate } from 'react-router';
import { HiLockClosed, MdOutlineMailOutline } from '@/assets';

const formFields = {
  email: { icon: MdOutlineMailOutline, type: 'email', placeholder: 'Email Address', autoComplete: 'email' },
  password: { icon: HiLockClosed, type: 'password', placeholder: 'Password', autoComplete: 'current-password' },
};

const LoginForm = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    onSubmit: async (values) => {
      console.log('Login form submitted:', values);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate('/');
    },
    validate: ({ email, password }) => {
      const errors = {};

      if (!email) errors.email = 'Email is required';
      else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) errors.email = 'Invalid email address';

      if (!password) errors.password = 'Password is required';
      else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
      return errors;
    },
  });

  const isFormDisabled = !formik.values.email || !formik.values.password;

  return (
    <div className='w-full max-w-md mx-auto p-6'>
      <h2 className='text-3xl font-bold text-black mb-3'>Hello Again!</h2>
      <p className='text-lg text-black mb-8'>Welcome Back</p>

      <form className='space-y-4' onSubmit={formik.handleSubmit}>
        {Object.entries(formFields).map(([key, { icon, type, placeholder, autoComplete }]) => {
          const IconComponent = icon;
          return (
            <div key={key}>
              <div className='flex items-center bg-white border border-[var(--input)] hover:border-[var(--border)] rounded-full px-4 py-3 transition-colors'>
                <IconComponent className='w-5 h-5 text-gray-400 mr-2' />
                <input
                  id={key}
                  name={key}
                  type={type}
                  placeholder={placeholder}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values[key]}
                  className='border-none shadow-none p-0 h-auto text-sm focus-visible:ring-0 focus-visible:ring-offset-0 outline-none flex-1 bg-transparent'
                  autoComplete={autoComplete}
                  aria-describedby={`${key}-error`}
                />
              </div>

              {formik.touched[key] && formik.errors[key] && (
                <p id={`${key}-error`} className='text-xs text-red-500 ml-2 mt-1' role='alert'>
                  {formik.errors[key]}
                </p>
              )}
            </div>
          );
        })}

        <button
          type='submit'
          className='w-full h-11 rounded-full text-white bg-black hover:bg-gray-800 transition disabled:opacity-50 cursor-pointer flex items-center justify-center'
          disabled={isFormDisabled || formik.isSubmitting}
          aria-describedby={isFormDisabled ? 'submit-error' : undefined}>
          {formik.isSubmitting ? <Loader size={20} /> : 'Log In'}
        </button>

        {isFormDisabled && (
          <p id='submit-error' className='text-xs text-gray-500 text-center'>
            Please fill in all required fields
          </p>
        )}
      </form>

      <p className='text-center text-sm text-[var(--black)] mt-5 cursor-pointer hover:underline'>Forgot Password</p>
    </div>
  );
};

export default LoginForm;
