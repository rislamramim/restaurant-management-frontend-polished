import React, { useState, useEffect } from 'react';
import { FaUsers, FaUtensils, FaShoppingCart, FaChartLine, FaCrown, FaUserFriends } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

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

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('serverToken');
        
        const response = await axios.get('http://localhost:5000/admin/stats', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.data.success) {
          setStats(response.data.data);
          toast.success('Dashboard data loaded successfully');
        } else {
          toast.error('Failed to load dashboard data');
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

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="stat bg-base-200 rounded-lg shadow-lg">
            <div className="stat-figure text-primary">
              <FaUsers className="text-3xl" />
            </div>
            <div className="stat-title">Total Users</div>
            <div className="stat-value text-primary">{stats.overview.totalUsers}</div>
            <div className="stat-desc">Registered users</div>
          </div>

          <div className="stat bg-base-200 rounded-lg shadow-lg">
            <div className="stat-figure text-secondary">
              <FaUtensils className="text-3xl" />
            </div>
            <div className="stat-title">Total Foods</div>
            <div className="stat-value text-secondary">{stats.overview.totalFoods}</div>
            <div className="stat-desc">Available items</div>
          </div>

          <div className="stat bg-base-200 rounded-lg shadow-lg">
            <div className="stat-figure text-accent">
              <FaShoppingCart className="text-3xl" />
            </div>
            <div className="stat-title">Total Orders</div>
            <div className="stat-value text-accent">{stats.overview.totalOrders}</div>
            <div className="stat-desc">Completed orders</div>
          </div>

          <div className="stat bg-base-200 rounded-lg shadow-lg">
            <div className="stat-figure text-success">
              <span className="text-3xl">৳</span>
            </div>
            <div className="stat-title">Total Revenue</div>
            <div className="stat-value text-success">৳{stats.overview.totalRevenue}</div>
            <div className="stat-desc">Total earnings</div>
          </div>
        </div>

        {/* User Roles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title flex items-center gap-2">
                <FaCrown className="text-warning" />
                User Roles Distribution
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    <FaCrown className="text-error" />
                    Admins
                  </span>
                  <span className="badge badge-error">{stats.userRoles.admins}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-2">
                    <FaUserFriends className="text-primary" />
                    Users
                  </span>
                  <span className="badge badge-primary">{stats.userRoles.users}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title">Quick Actions</h2>
              <div className="space-y-2">
                <button className="btn btn-primary btn-sm w-full">
                  View All Users
                </button>
                <button className="btn btn-secondary btn-sm w-full">
                  View All Orders
                </button>
                <button className="btn btn-accent btn-sm w-full">
                  System Settings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Foods */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title">Recent Foods Added</h2>
              <div className="space-y-2">
                {stats.recentActivity.recentFoods.slice(0, 5).map((food, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-base-100 rounded">
                    <div>
                      <p className="font-medium">{food.name}</p>
                      <p className="text-sm text-base-content/60">by {food.addedBy?.name}</p>
                    </div>
                    <span className="text-sm text-primary">৳{food.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card bg-base-200 shadow-lg">
            <div className="card-body">
              <h2 className="card-title">Recent Orders</h2>
              <div className="space-y-2">
                {stats.recentActivity.recentOrders.slice(0, 5).map((order, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-base-100 rounded">
                    <div>
                      <p className="font-medium">{order.foodName}</p>
                      <p className="text-sm text-base-content/60">by {order.buyer?.name}</p>
                    </div>
                    <span className="text-sm text-success">৳{order.totalPrice}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
