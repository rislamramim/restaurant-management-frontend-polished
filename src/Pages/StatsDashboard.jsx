// Create StatsDashboard.jsx
import React, { useState, useEffect } from 'react';
import { FaUsers, FaUtensils, FaShoppingCart, FaChartLine } from 'react-icons/fa';
import axios from 'axios';

const StatsDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalFoods: 0,
    totalOrders: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:5000/admin/stats', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('serverToken')}`
          }
        });
        
        if (response.data.success) {
          setStats(response.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="stat bg-base-200 rounded-lg shadow">
        <div className="stat-figure text-primary">
          <FaUsers className="text-3xl" />
        </div>
        <div className="stat-title">Total Users</div>
        <div className="stat-value text-primary">{stats.totalUsers}</div>
      </div>

      <div className="stat bg-base-200 rounded-lg shadow">
        <div className="stat-figure text-secondary">
          <FaUtensils className="text-3xl" />
        </div>
        <div className="stat-title">Total Foods</div>
        <div className="stat-value text-secondary">{stats.totalFoods}</div>
      </div>

      <div className="stat bg-base-200 rounded-lg shadow">
        <div className="stat-figure text-accent">
          <FaShoppingCart className="text-3xl" />
        </div>
        <div className="stat-title">Total Orders</div>
        <div className="stat-value text-accent">{stats.totalOrders}</div>
      </div>

      <div className="stat bg-base-200 rounded-lg shadow">
        <div className="stat-figure text-success">
          <FaChartLine className="text-3xl" />
        </div>
        <div className="stat-title">Revenue</div>
        <div className="stat-value text-success">৳{stats.totalRevenue}</div>
      </div>
    </div>
  );
};
export default StatsDashboard;