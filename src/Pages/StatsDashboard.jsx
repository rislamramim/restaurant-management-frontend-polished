// import React, { useState, useEffect } from 'react';
// import { FaChartLine, FaUsers, FaUtensils, FaShoppingCart, FaChartBar } from 'react-icons/fa';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import { useAuth } from '../context/AuthContext';

// // Import child components
// import StatsOverview from '../components/admin/StatsOverview';
// import UserManagement from '../components/admin/UserManagement';
// import FoodManagement from '../components/admin/FoodManagement';
// import OrderManagement from '../components/admin/OrderManagement';
// import RecentActivity from '../components/admin/RecentActivity';

// const StatsDashboard = () => {
//   const { user } = useAuth();
//   const [stats, setStats] = useState({
//     overview: {
//       totalUsers: 0,
//       totalFoods: 0,
//       totalOrders: 0,
//       totalRevenue: 0
//     },
//     userRoles: {
//       admins: 0,
//       users: 0
//     },
//     recentActivity: {
//       recentFoods: [],
//       recentOrders: []
//     }
//   });
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('overview');

//   // Tab configuration with icons and colors
//   const tabs = [
//     {
//       id: 'overview',
//       label: 'Overview',
//       icon: FaChartBar,
//       color: 'text-blue-600',
//       activeColor: 'text-blue-700',
//       borderColor: 'border-blue-500',
//       bgColor: 'bg-blue-50'
//     },
//     {
//       id: 'users',
//       label: 'Users',
//       icon: FaUsers,
//       color: 'text-green-600',
//       activeColor: 'text-green-700',
//       borderColor: 'border-green-500',
//       bgColor: 'bg-green-50'
//     },
//     {
//       id: 'foods',
//       label: 'Foods',
//       icon: FaUtensils,
//       color: 'text-orange-600',
//       activeColor: 'text-orange-700',
//       borderColor: 'border-orange-500',
//       bgColor: 'bg-orange-50'
//     },
//     {
//       id: 'orders',
//       label: 'Orders',
//       icon: FaShoppingCart,
//       color: 'text-purple-600',
//       activeColor: 'text-purple-700',
//       borderColor: 'border-purple-500',
//       bgColor: 'bg-purple-50'
//     }
//   ];

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         setLoading(true);
//         const token = localStorage.getItem('serverToken');

//         const response = await axios.get('http://localhost:5000/admin/stats', {
//           headers: { Authorization: `Bearer ${token}` }
//         });

//         if (response.data.success) {
//           setStats(response.data.data);
//           toast.success('Dashboard data loaded successfully');
//         }
//       } catch (error) {
//         console.error('Failed to fetch stats:', error);
//         toast.error('Failed to load dashboard data');
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user && user.role === 'admin') {
//       fetchStats();
//     }
//   }, [user]);

//   if (user?.role !== 'admin') {
//     return (
//       <div className="min-h-screen bg-base-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-6xl mb-4">🚫</div>
//           <h2 className="text-2xl font-bold mb-4 text-error">Access Denied</h2>
//           <p className="mb-4 text-base-content/70">Admin access required to view this page</p>
//           <div className="badge badge-error">Insufficient Permissions</div>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-base-100">
//         <div className="container mx-auto px-4 py-8">
//           <div className="text-center">
//             <span className="loading loading-spinner loading-lg text-primary"></span>
//             <p className="mt-4 text-lg">Loading dashboard...</p>
//             <div className="flex justify-center mt-4 space-x-2">
//               <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
//               <div className="w-3 h-3 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
//               <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-base-100">
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
//             <FaChartLine className="animate-pulse" />
//             Admin Dashboard
//           </h1>
//           <p className="text-lg text-base-content/70">
//             Restaurant Management System Overview
//           </p>
//           <div className="badge badge-primary badge-lg mt-2">
//             Welcome, {user?.name}
//           </div>
//         </div>

//         {/* Enhanced Tab Navigation */}
//         <div className="mb-8">
//           <div className="flex flex-wrap justify-center gap-2 p-2 bg-base-200 rounded-xl shadow-inner">
//             {tabs.map((tab) => {
//               const IconComponent = tab.icon;
//               const isActive = activeTab === tab.id;

//               return (
//                 <button
//                   key={tab.id}
//                   className={`
//                     relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform
//                     flex items-center gap-2 min-w-[120px] justify-center
//                     ${isActive 
//                       ? `${tab.activeColor} ${tab.bgColor} shadow-lg scale-105 border-2 ${tab.borderColor}` 
//                       : `${tab.color} hover:${tab.bgColor} hover:scale-102 border-2 border-transparent hover:${tab.borderColor}`
//                     }
//                   `}
//                   onClick={() => setActiveTab(tab.id)}
//                 >
//                   <IconComponent className={`text-lg ${isActive ? 'animate-pulse' : ''}`} />
//                   <span>{tab.label}</span>

//                   {/* Animated underline */}
//                   {isActive && (
//                     <div 
//                       className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r ${tab.borderColor.replace('border', 'from')} to-transparent rounded-full animate-pulse`}
//                       style={{
//                         width: '80%',
//                         background: `linear-gradient(90deg, ${
//                           tab.id === 'overview' ? '#3B82F6' :
//                           tab.id === 'users' ? '#10B981' :
//                           tab.id === 'foods' ? '#F59E0B' :
//                           tab.id === 'orders' ? '#8B5CF6' : '#6B7280'
//                         }, transparent)`
//                       }}
//                     />
//                   )}

//                   {/* Glow effect for active tab */}
//                   {isActive && (
//                     <div 
//                       className={`absolute inset-0 rounded-lg opacity-20 ${tab.bgColor} animate-ping`}
//                       style={{animationDuration: '2s'}}
//                     />
//                   )}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Tab indicator line */}
//           <div className="flex justify-center mt-4">
//             <div className="flex space-x-2">
//               {tabs.map((tab) => (
//                 <div
//                   key={tab.id}
//                   className={`h-1 w-8 rounded-full transition-all duration-300 ${
//                     activeTab === tab.id 
//                       ? `${tab.borderColor.replace('border', 'bg')} scale-x-150` 
//                       : 'bg-base-300'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Tab Content with Animation */}
//         <div className="space-y-8">
//           <div className="animate-fadeIn">
//             {activeTab === 'overview' && (
//               <div className="space-y-8 animate-slideInUp">
//                 <StatsOverview stats={stats} />
//                 <RecentActivity recentActivity={stats.recentActivity} />
//               </div>
//             )}

//             {activeTab === 'users' && (
//               <div className="animate-slideInUp">
//                 <UserManagement />
//               </div>
//             )}

//             {activeTab === 'foods' && (
//               <div className="animate-slideInUp">
//                 <FoodManagement />
//               </div>
//             )}

//             {activeTab === 'orders' && (
//               <div className="animate-slideInUp">
//                 <OrderManagement />
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Footer Stats */}
//         <div className="mt-12 text-center">
//           <div className="inline-flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full">
//             <div className="flex items-center gap-2">
//               <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
//               <span className="text-sm font-medium">System Online</span>
//             </div>
//             <div className="w-px h-4 bg-base-300"></div>
//             <span className="text-sm text-base-content/60">
//               Last updated: {new Date().toLocaleTimeString()}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Custom CSS for animations */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }

//         @keyframes slideInUp {
//           from { 
//             opacity: 0; 
//             transform: translateY(20px); 
//           }
//           to { 
//             opacity: 1; 
//             transform: translateY(0); 
//           }
//         }

//         .animate-fadeIn {
//           animation: fadeIn 0.5s ease-in-out;
//         }

//         .animate-slideInUp {
//           animation: slideInUp 0.6s ease-out;
//         }

//         .hover\\:scale-102:hover {
//           transform: scale(1.02);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default StatsDashboard;



import React, { useState, useEffect } from 'react';
import { FaChartLine, FaUsers, FaUtensils, FaShoppingCart, FaChartBar } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

// Import child components
import StatsOverview from '../components/admin/StatsOverview';
import UserManagement from '../components/admin/UserManagement';
import FoodManagement from '../components/admin/FoodManagement';
import OrderManagement from '../components/admin/OrderManagement';
import RecentActivity from '../components/admin/RecentActivity';

const StatsDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    overview: {
      totalUsers: 0,
      totalFoods: 0,
      totalOrders: 0,
      totalRevenue: 0
    },
    userRoles: {
      admins: 0,
      users: 0
    },
    recentActivity: {
      recentFoods: [],
      recentOrders: []
    }
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Tab configuration 
  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: FaChartBar,
      color: 'text-teal-600',
      activeColor: 'text-teal-700',
      borderColor: 'border-teal-500',
      bgColor: 'bg-teal-50',
      hexColor: '#14B8A6'
    },
    {
      id: 'users',
      label: 'Users',
      icon: FaUsers,
      color: 'text-green-600',
      activeColor: 'text-green-700',
      borderColor: 'border-green-500',
      bgColor: 'bg-green-50',
      hexColor: '#10B981'
    },
    {
      id: 'foods',
      label: 'Foods',
      icon: FaUtensils,
      color: 'text-orange-600',
      activeColor: 'text-orange-700',
      borderColor: 'border-orange-500',
      bgColor: 'bg-orange-50',
      hexColor: '#F59E0B'
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: FaShoppingCart,
      color: 'text-purple-600',
      activeColor: 'text-purple-700',
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-50',
      hexColor: '#8B5CF6'
    }
  ];


  // Function to get current active tab's color
  const getActiveTabColor = () => {
    const currentTab = tabs.find(tab => tab.id === activeTab);
    return currentTab ? currentTab.hexColor : '#6B7280';
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('serverToken');

        const response = await axios.get('http://localhost:5000/admin/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
          setStats(response.data.data);
          toast.success('Dashboard data loaded successfully');
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === 'admin') {
      fetchStats();
    }
  }, [user]);

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold mb-4 text-error">Access Denied</h2>
          <p className="mb-4 text-base-content/70">Admin access required to view this page</p>
          <div className="badge badge-error">Insufficient Permissions</div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Loading dashboard...</p>
            <div className="flex justify-center mt-4 space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <FaChartLine className="animate-pulse" />
            Admin Dashboard
          </h1>
          <p className="text-lg text-base-content/70">
            Restaurant Management System Overview
          </p>
          <div className="badge badge-primary badge-lg mt-2">
            Welcome, {user?.name}
          </div>
        </div>

        {/* Enhanced Tab Navigation with Dynamic Colors */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 p-2 bg-base-200 rounded-xl shadow-inner">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  className={`
                    relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform
                    flex items-center gap-2 min-w-[120px] justify-center
                    ${isActive
                      ? `${tab.activeColor} ${tab.bgColor} shadow-lg scale-105 border-2 ${tab.borderColor}`
                      : `${tab.color} hover:${tab.bgColor} hover:scale-102 border-2 border-transparent hover:${tab.borderColor}`
                    }
                  `}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <IconComponent className={`text-lg ${isActive ? 'animate-pulse' : ''}`} />
                  <span>{tab.label}</span>

                  {/* Dynamic Animated underline - Uses tab's own color */}
                  {isActive && (
                    <div
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 rounded-full animate-pulse"
                      style={{
                        width: '80%',
                        background: `linear-gradient(90deg, ${tab.hexColor}, transparent)`
                      }}
                    />
                  )}

                  {/* Glow effect for active tab */}
                  {isActive && (
                    <div
                      className={`absolute inset-0 rounded-lg opacity-20 ${tab.bgColor} animate-ping`}
                      style={{ animationDuration: '2s' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Dynamic Tab indicator line */}
          <div className="flex justify-center mt-4">
            <div className="flex space-x-2">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  className={`h-1 w-8 rounded-full transition-all duration-300`}
                  style={{
                    backgroundColor: activeTab === tab.id ? tab.hexColor : '#D1D5DB',
                    transform: activeTab === tab.id ? 'scaleX(1.5)' : 'scaleX(1)'
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content with Animation */}
        <div className="space-y-8">
          <div className="animate-fadeIn">
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-slideInUp">
                <StatsOverview stats={stats} />
                <RecentActivity recentActivity={stats.recentActivity} />
              </div>
            )}

            {activeTab === 'users' && (
              <div className="animate-slideInUp">
                <UserManagement />
              </div>
            )}

            {activeTab === 'foods' && (
              <div className="animate-slideInUp">
                <FoodManagement />
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="animate-slideInUp">
                <OrderManagement />
              </div>
            )}
          </div>
        </div>

        {/* Footer Stats with Dynamic Active Color */}
        <div className="mt-12 text-center">
          <div
            className="inline-flex items-center gap-4 px-6 py-3 rounded-full border-2"
            style={{
              background: `linear-gradient(135deg, ${getActiveTabColor()}15, transparent)`,
              borderColor: `${getActiveTabColor()}30`
            }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ backgroundColor: getActiveTabColor() }}
              ></div>
              <span className="text-sm font-medium">System Online</span>
            </div>
            <div className="w-px h-4 bg-base-300"></div>
            <span className="text-sm text-base-content/60">
              Last updated: {new Date().toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
        
        .animate-slideInUp {
          animation: slideInUp 0.6s ease-out;
        }
        
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

export default StatsDashboard;
