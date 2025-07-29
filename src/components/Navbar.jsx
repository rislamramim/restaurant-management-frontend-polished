// import React from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { FaUser, FaPlus, FaList, FaChartLine, FaShoppingCart, FaSignOutAlt, FaSun, FaMoon } from 'react-icons/fa';
// import { useAuth } from '../context/AuthContext';
// import { useTheme } from '../context/ThemeContext';

// const Navbar = () => {
//   const { user, logout, loading } = useAuth();
//   const { theme, toggleTheme } = useTheme();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Active link check function
//   const isActiveLink = (path) => {
//     return location.pathname === path;
//   };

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
//       <div className="navbar bg-base-100 shadow-lg px-4 sticky top-0 z-50">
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
//     <div className="navbar bg-base-100 shadow-lg px-4 sticky top-0 z-50 backdrop-blur-sm bg-base-100/95">
//       {/* Mobile Menu */}
//       <div className="navbar-start">
//         <div className="dropdown">
//           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
//             </svg>
//           </div>
//           <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
//             <li>
//               <Link
//                 to="/"
//                 className={isActiveLink('/') ? 'active bg-primary text-white' : ''}
//               >
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/all-foods"
//                 className={isActiveLink('/all-foods') ? 'active bg-primary text-white' : ''}
//               >
//                 All Foods
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/gallery"
//                 className={isActiveLink('/gallery') ? 'active bg-primary text-white' : ''}
//               >
//                 Gallery
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Logo */}
//         <Link to="/" className="btn btn-ghost text-xl font-bold text-primary hover:scale-105 transition-transform">
//           🍽️ TastyBites
//         </Link>
//       </div>

//       {/* Desktop Menu */}
//       <div className="navbar-center hidden lg:flex">
//         <ul className="menu menu-horizontal px-1 gap-2">
//           <li>
//             <Link
//               to="/"
//               className={`btn btn-ghost transition-all duration-200 ${isActiveLink('/')
//                   ? 'bg-primary text-white hover:bg-primary-focus'
//                   : 'hover:bg-primary hover:text-white'
//                 }`}
//             >
//               Home
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/all-foods"
//               className={`btn btn-ghost transition-all duration-200 ${isActiveLink('/all-foods')
//                   ? 'bg-primary text-white hover:bg-primary-focus'
//                   : 'hover:bg-primary hover:text-white'
//                 }`}
//             >
//               All Foods
//             </Link>
//           </li>
//           <li>
//             <Link
//               to="/gallery"
//               className={`btn btn-ghost transition-all duration-200 ${isActiveLink('/gallery')
//                   ? 'bg-primary text-white hover:bg-primary-focus'
//                   : 'hover:bg-primary hover:text-white'
//                 }`}
//             >
//               Gallery
//             </Link>
//           </li>
//         </ul>
//       </div>

//       {/* Auth Section */}
//       <div className="navbar-end">
//         {/* Theme Toggle Button */}
//         <button
//           onClick={toggleTheme}
//           className="btn btn-ghost btn-circle mr-2 hover:bg-base-200 transition-colors"
//           title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
//         >
//           {theme === 'light' ? (
//             <FaMoon className="text-xl text-blue-600 hover:text-blue-700 transition-colors" />
//           ) : (
//             <FaSun className="text-xl text-yellow-400 hover:text-yellow-500 transition-colors" />
//           )}
//         </button>

//         {user ? (
//           // Logged in user - Profile dropdown
//           <div className="dropdown dropdown-end">
//             <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:ring-2 hover:ring-primary hover:ring-offset-2 transition-all">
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

//             <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-base-100 rounded-box w-60 border border-base-300">
//               <li className="menu-title px-4 py-2">
//                 <div className="flex flex-col items-start">
//                   <span className="font-semibold text-base-content">{user.name || user.email}</span>
//                   <span className={`badge badge-xs mt-1 ${user.role === 'admin' ? 'badge-error' : 'badge-primary'}`}>
//                     {user.role || 'user'}
//                   </span>
//                 </div>
//               </li>

//               <div className="divider my-1"></div>

//               {/* Admin Dashboard Link */}
//               {user && user.role === 'admin' && (
//                 <li>
//                   <Link
//                     to="/admin/dashboard"
//                     className={`flex items-center gap-2 hover:bg-error hover:text-white transition-colors ${isActiveLink('/admin/dashboard') ? 'bg-error text-white' : ''
//                       }`}
//                   >
//                     <FaChartLine className="text-error" />
//                     Admin Dashboard
//                   </Link>
//                 </li>
//               )}

//               <li>
//                 <Link
//                   to="/update-profile"
//                   className={`flex items-center gap-2 hover:bg-primary hover:text-white transition-colors ${isActiveLink('/update-profile') ? 'bg-primary text-white' : ''
//                     }`}
//                 >
//                   <FaUser className="text-primary" />
//                   Update Profile
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   to="/my-foods"
//                   className={`flex items-center gap-2 hover:bg-primary hover:text-white transition-colors ${isActiveLink('/my-foods') ? 'bg-primary text-white' : ''
//                     }`}
//                 >
//                   <FaList className="text-primary" />
//                   My Foods
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   to="/add-food"
//                   className={`flex items-center gap-2 hover:bg-primary hover:text-white transition-colors ${isActiveLink('/add-food') ? 'bg-primary text-white' : ''
//                     }`}
//                 >
//                   <FaPlus className="text-primary" />
//                   Add Food
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   to="/my-orders"
//                   className={`flex items-center gap-2 hover:bg-primary hover:text-white transition-colors ${isActiveLink('/my-orders') ? 'bg-primary text-white' : ''
//                     }`}
//                 >
//                   <FaShoppingCart className="text-primary" />
//                   My Orders
//                 </Link>
//               </li>

//               <div className="divider my-1"></div>

//               <li>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center gap-2 text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
//                 >
//                   <FaSignOutAlt />
//                   Logout
//                 </button>
//               </li>
//             </ul>
//           </div>
//         ) : (
//           // Not logged in - Login button
//           <Link to="/login" className="btn btn-primary hover:scale-105 transition-transform">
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
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaPlus, FaList, FaChartLine, FaShoppingCart, FaSignOutAlt, FaSun, FaMoon, FaHome, FaUtensils, FaImages } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation links configuration with colors and icons
  const navLinks = [
    {
      path: '/',
      label: 'Home',
      icon: FaHome,
      color: 'text-teal-600',
      activeColor: 'text-teal-700',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-500',
      hexColor: '#14B8A6'
    },
    {
      path: '/all-foods',
      label: 'All Foods',
      icon: FaUtensils,
      color: 'text-orange-600',
      activeColor: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-500',
      hexColor: '#F59E0B'
    },
    {
      path: '/gallery',
      label: 'Gallery',
      icon: FaImages,
      color: 'text-purple-600',
      activeColor: 'text-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-500',
      hexColor: '#8B5CF6'
    }
  ];

  // Profile dropdown links configuration
  const profileLinks = [
    {
      path: '/update-profile',
      label: 'Update Profile',
      icon: FaUser,
      color: 'text-blue-600',
      hexColor: '#3B82F6'
    },
    {
      path: '/my-foods',
      label: 'My Foods',
      icon: FaList,
      color: 'text-green-600',
      hexColor: '#10B981'
    },
    {
      path: '/add-food',
      label: 'Add Food',
      icon: FaPlus,
      color: 'text-indigo-600',
      hexColor: '#6366F1'
    },
    {
      path: '/my-orders',
      label: 'My Orders',
      icon: FaShoppingCart,
      color: 'text-pink-600',
      hexColor: '#EC4899'
    }
  ];

  // Active link check function
  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  // Get active link color
  const getActiveLinkColor = (path) => {
    const link = navLinks.find(link => link.path === path);
    return link ? link.hexColor : '#6B7280';
  };

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="navbar bg-base-100 shadow-lg px-4 sticky top-0 z-50">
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
    <div className="navbar bg-base-100/95 backdrop-blur-sm shadow-lg px-4 sticky top-0 z-50 border-b border-base-200">
      {/* Mobile Menu */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden hover:bg-base-200 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
            </svg>
          </div>
          
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-xl bg-base-100 rounded-xl w-60 border border-base-200">
            {navLinks.map((link) => {
              const IconComponent = link.icon;
              const isActive = isActiveLink(link.path);
              
              return (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative
                      ${isActive 
                        ? `${link.activeColor} ${link.bgColor} shadow-md border-l-4 ${link.borderColor}` 
                        : `${link.color} hover:${link.bgColor} hover:scale-102`
                      }
                    `}
                  >
                    <IconComponent className={`text-lg ${isActive ? 'animate-pulse' : ''}`} />
                    <span className="font-medium">{link.label}</span>
                    
                    {/* Active indicator for mobile */}
                    {isActive && (
                      <div 
                        className="absolute right-2 w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: link.hexColor }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Logo with animation */}
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary hover:scale-105 transition-transform duration-300">
          <span className="animate-pulse">🍽️</span> TastyBites
        </Link>
      </div>

      {/* Desktop Menu with Enhanced Active States */}
      <div className="navbar-center hidden lg:flex">
        <div className="flex items-center gap-2 p-2 bg-base-200/50 rounded-xl">
          {navLinks.map((link) => {
            const IconComponent = link.icon;
            const isActive = isActiveLink(link.path);
            
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform
                  flex items-center gap-2 min-w-[120px] justify-center
                  ${isActive 
                    ? `${link.activeColor} ${link.bgColor} shadow-lg scale-105 border-2 ${link.borderColor}` 
                    : `${link.color} hover:${link.bgColor} hover:scale-102 border-2 border-transparent hover:${link.borderColor}`
                  }
                `}
              >
                <IconComponent className={`text-lg ${isActive ? 'animate-pulse' : ''}`} />
                <span>{link.label}</span>
                
                {/* Dynamic Animated underline */}
                {isActive && (
                  <div 
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 rounded-full animate-pulse"
                    style={{
                      width: '80%',
                      background: `linear-gradient(90deg, ${link.hexColor}, transparent)`
                    }}
                  />
                )}
                
                {/* Glow effect for active link */}
                {isActive && (
                  <div 
                    className={`absolute inset-0 rounded-lg opacity-20 ${link.bgColor} animate-ping`}
                    style={{animationDuration: '2s'}}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Auth Section */}
      <div className="navbar-end flex items-center gap-2">
        {/* Enhanced Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle hover:bg-base-200 hover:scale-110 transition-all duration-300 relative"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <FaMoon className="text-xl text-blue-600 hover:text-blue-700 transition-colors animate-pulse" />
          ) : (
            <FaSun className="text-xl text-yellow-400 hover:text-yellow-500 transition-colors animate-spin" style={{animationDuration: '3s'}} />
          )}
          
          {/* Theme toggle indicator */}
          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full ${theme === 'light' ? 'bg-blue-500' : 'bg-yellow-400'} animate-bounce`} />
        </button>

        {user ? (
          // Enhanced Profile dropdown
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:ring-2 hover:ring-primary hover:ring-offset-2 transition-all duration-300 relative">
              <div className="w-10 rounded-full">
                <img
                  alt={user.name || 'User'}
                  src={user.photoURL}
                  className="w-full h-full rounded-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || user.email)}&background=FF6B35&color=fff`;
                  }}
                />
              </div>
              
              {/* Online indicator */}
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-base-100 animate-pulse" />
            </div>
            
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-xl bg-base-100 rounded-xl w-64 border border-base-200">
              {/* User Info Header */}
              <li className="menu-title px-4 py-3 border-b border-base-200 mb-2">
                <div className="flex flex-col items-start">
                  <span className="font-bold text-base-content text-base">{user.name || user.email}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`badge badge-xs ${user.role === 'admin' ? 'badge-error' : 'badge-primary'} animate-pulse`}>
                      {user.role || 'user'}
                    </span>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs text-base-content/60">Online</span>
                  </div>
                </div>
              </li>
              
              {/* Admin Dashboard Link */}
              {user && user.role === 'admin' && (
                <li>
                  <Link 
                    to="/admin/dashboard" 
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative ${
                      isActiveLink('/admin/dashboard') 
                        ? 'bg-error/10 text-error border-l-4 border-error' 
                        : 'hover:bg-error/5 hover:text-error'
                    }`}
                  >
                    <FaChartLine className="text-error" />
                    <span className="font-medium">Admin Dashboard</span>
                    {isActiveLink('/admin/dashboard') && (
                      <div className="absolute right-2 w-2 h-2 bg-error rounded-full animate-pulse" />
                    )}
                  </Link>
                </li>
              )}
              
              {/* Profile Links */}
              {profileLinks.map((link) => {
                const IconComponent = link.icon;
                const isActive = isActiveLink(link.path);
                
                return (
                  <li key={link.path}>
                    <Link 
                      to={link.path} 
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative ${
                        isActive 
                          ? 'bg-primary/10 text-primary border-l-4 border-primary' 
                          : `hover:bg-primary/5 hover:text-primary ${link.color}`
                      }`}
                    >
                      <IconComponent className={link.color} />
                      <span className="font-medium">{link.label}</span>
                      {isActive && (
                        <div 
                          className="absolute right-2 w-2 h-2 rounded-full animate-pulse"
                          style={{ backgroundColor: link.hexColor }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
              
              <div className="divider my-2"></div>
              
              {/* Logout Button */}
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-all duration-300 font-medium"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </li>
            </ul>
          </div>
        ) : (
          // Enhanced Login button
          <Link to="/login" className="btn btn-primary hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            <FaUser className="mr-2" />
            Login
          </Link>
        )}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

export default Navbar;
