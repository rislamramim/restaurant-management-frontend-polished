import React, { useState, useEffect } from 'react';
import { FaChartLine } from 'react-icons/fa';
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
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="mb-4">Admin access required to view this page</p>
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
            <FaChartLine />
            Admin Dashboard
          </h1>
          <p className="text-lg text-base-content/70">
            Restaurant Management System Overview
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="tabs tabs-boxed justify-center mb-8">
          <button 
            className={`tab ${activeTab === 'overview' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab ${activeTab === 'users' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
          <button 
            className={`tab ${activeTab === 'foods' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('foods')}
          >
            Foods
          </button>
          <button 
            className={`tab ${activeTab === 'orders' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'overview' && (
            <>
              <StatsOverview stats={stats} />
              <RecentActivity recentActivity={stats.recentActivity} />
            </>
          )}
          
          {activeTab === 'users' && (
            <UserManagement />
          )}
          
          {activeTab === 'foods' && (
            <FoodManagement />
          )}
          
          {activeTab === 'orders' && (
            <OrderManagement />
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
