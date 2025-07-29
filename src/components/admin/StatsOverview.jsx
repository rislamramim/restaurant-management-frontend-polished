import React from 'react';
import { FaUsers, FaUtensils, FaShoppingCart, FaCrown, FaUserFriends } from 'react-icons/fa';

const StatsOverview = ({ stats }) => {
  return (
    <>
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
      <div className="card bg-base-200 shadow-lg mb-8">
        <div className="card-body">
          <h2 className="card-title flex items-center gap-2">
            <FaCrown className="text-warning" />
            User Roles Distribution
          </h2>
          <div className="grid grid-cols-2 gap-4">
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
    </>
  );
};

export default StatsOverview;
