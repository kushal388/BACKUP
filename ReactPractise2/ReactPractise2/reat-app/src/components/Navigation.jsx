import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/propsdrilling', label: 'Props Drilling' },
    { path: '/debouncing', label: 'Debouncing' },
    { path: '/fetchapi', label: 'Fetch API' },
    { path: '/axiosapi', label: 'Axios API' },
    { path: '/hooks', label: 'Hooks' },
    { path: '/usestate', label: 'useState Hook' },
    { path: '/useref', label: 'useRef Hook' },
    { path: '/useeffect', label: 'useEffect Hook' },
    { path: '/usememo', label: 'useMemo Hook' },
    { path: '/usecallback', label: 'useCallback Hook' },
    { path: '/usecontext', label: 'useContext Hook' },
    { path: '/usereducer', label: 'useReducer Hook' },
    { path: '/uselayout', label: 'useLayoutEffect Hook' },
    { path: '/custom', label: 'Custom Hook' },
    { path: '/controlled', label: 'Controlled Component' },
    { path: '/uncontrolled', label: 'Uncontrolled Component' },
    { path: '/higherorder', label: 'Higher Order Component' },
    { path: '/lifecycle', label: 'Component LifeCycle' },
    { path: '/native', label: 'React And React Native' },
    { path: '/delay', label: 'Btn delay' },
    
  ];

  return (
    <nav className="bg-gray-500 p-4 shadow-lg">
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 justify-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={item.path} className="flex justify-center">
              <Link
                to={item.path}
                className={`w-40 text-center px-4 py-2 rounded-xl text-lg font-bold transition-all duration-300 shadow-sm ${
                  isActive
                    ? 'bg-green-600 text-white'
                    : 'bg-black text-white hover:bg-orange-600'
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navigation;
