// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaUser, FaPlus, FaList, FaShoppingCart, FaSignOutAlt } from 'react-icons/fa';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout, loading } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = async () => {
//     try {
//       await logout();
//       navigate('/');
//     } catch (error) {
//       console.error('Logout error:', error);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="navbar bg-base-100 shadow-lg px-4">
//         <div className="navbar-start">
//           <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
//             🍽️ TastyBites
//           </Link>
//         </div>
//         <div className="navbar-end">
//           <span className="loading loading-spinner loading-md"></span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="navbar bg-base-100 shadow-lg px-4">
//       {/* Mobile Menu */}
//       <div className="navbar-start">
//         <div className="dropdown">
//           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
//             </svg>
//           </div>
//           <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/all-foods">All Foods</Link></li>
//             <li><Link to="/gallery">Gallery</Link></li>
//           </ul>
//         </div>

//         {/* Logo */}
//         <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
//           🍽️ TastyBites
//         </Link>
//       </div>

//       {/* Desktop Menu */}
//       <div className="navbar-center hidden lg:flex">
//         <ul className="menu menu-horizontal px-1">
//           <li><Link to="/" className="btn btn-ghost">Home</Link></li>
//           <li><Link to="/all-foods" className="btn btn-ghost">All Foods</Link></li>
//           <li><Link to="/gallery" className="btn btn-ghost">Gallery</Link></li>
//         </ul>
//       </div>

//       {/* Auth Section */}
//       <div className="navbar-end">
//         {user ? (
//           // Logged in user - Profile dropdown
//           <div className="dropdown dropdown-end">
//             <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
//               <div className="w-10 rounded-full">
//                 <img
//                   alt={user.name || 'User'}
//                   src={user.photoURL}
//                   className="w-full h-full rounded-full object-cover"
//                   onError={(e) => {
//                     // Fallback to UI-avatars if image fails
//                     e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || user.email)}&background=FF6B35&color=fff`;
//                   }}
//                 />
//               </div>
//             </div>
//             <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
//               <li className="menu-title">
//                 <span>{user.name || user.email}</span>
//               </li>
//               <li>
//                 <Link to="/my-foods" className="flex items-center gap-2">
//                   <FaList className="text-primary" />
//                   My Foods
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/add-food" className="flex items-center gap-2">
//                   <FaPlus className="text-primary" />
//                   Add Food
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/my-orders" className="flex items-center gap-2">
//                   <FaShoppingCart className="text-primary" />
//                   My Orders
//                 </Link>
//               </li>
//               <li>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center gap-2 text-red-500 hover:text-red-700"
//                 >
//                   <FaSignOutAlt />
//                   Logout
//                 </button>
//               </li>
//             </ul>
//           </div>
//         ) : (
//           // Not logged in - Login button
//           <Link to="/login" className="btn btn-primary">
//             <FaUser className="mr-2" />
//             Login
//           </Link>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaPlus, FaList, FaChartLine, FaShoppingCart, FaSignOutAlt, FaSun, FaMoon } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="navbar bg-base-100 shadow-lg px-4">
        <div className="navbar-start">
          <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
            🍽️ TastyBites
          </Link>
        </div>
        <div className="navbar-end">
          <span className="loading loading-spinner loading-md"></span>
        </div>
      </div>
    );
  }

  return (
    <div className="navbar bg-base-100 shadow-lg px-4">
      {/* Mobile Menu */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/all-foods">All Foods</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>

        {/* Logo */}
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
          🍽️ TastyBites
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/" className="btn btn-ghost">Home</Link></li>
          <li><Link to="/all-foods" className="btn btn-ghost">All Foods</Link></li>
          <li><Link to="/gallery" className="btn btn-ghost">Gallery</Link></li>
        </ul>
      </div>

      {/* Auth Section */}
      <div className="navbar-end">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle mr-2"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <FaMoon className="text-xl text-blue-600" />
          ) : (
            <FaSun className="text-xl text-yellow-400" />
          )}
        </button>

        {user ? (
          // Logged in user - Profile dropdown
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt={user.name || 'User'}
                  src={user.photoURL}
                  className="w-full h-full rounded-full object-cover"
                  onError={(e) => {
                    // Fallback to UI-avatars if image fails
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || user.email)}&background=FF6B35&color=fff`;
                  }}
                />
              </div>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
              <li className="menu-title">
                <span>{user.name || user.email}</span>
                {/* Role badge add করুন */}
                <span className={`badge badge-xs ${user.role === 'admin' ? 'badge-error' : 'badge-primary'}`}>
                  {user.role || 'user'}
                </span>
              </li>
              {/* Admin Dashboard Link - Debug version */}
              {user && user.role === 'admin' && (
                <li>
                  <Link to="/admin/dashboard" className="flex items-center gap-2">
                    <FaChartLine className="text-error" />
                    Admin Dashboard
                  </Link>
                </li>
              )}
              <li>
                <Link to="/update-profile" className="flex items-center gap-2">
                  <FaUser className="text-primary" />
                  Update Profile
                </Link>
              </li>
              <li>
                <Link to="/my-foods" className="flex items-center gap-2">
                  <FaList className="text-primary" />
                  My Foods
                </Link>
              </li>
              <li>
                <Link to="/add-food" className="flex items-center gap-2">
                  <FaPlus className="text-primary" />
                  Add Food
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="flex items-center gap-2">
                  <FaShoppingCart className="text-primary" />
                  My Orders
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-500 hover:text-red-700"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          // Not logged in - Login button
          <Link to="/login" className="btn btn-primary">
            <FaUser className="mr-2" />
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
