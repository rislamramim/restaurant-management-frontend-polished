import React from 'react';
import { FaUsers, FaUtensils, FaShoppingCart, FaCog, FaDownload, FaRefresh } from 'react-icons/fa';
import toast from 'react-hot-toast';

const QuickActions = ({ onRefresh }) => {
  const handleExportData = () => {
    toast.info('Export functionality coming soon!');
  };

  const handleSystemSettings = () => {
    toast.info('System settings coming soon!');
  };

  const quickActions = [
    {
      title: 'Refresh Data',
      icon: FaRefresh,
      color: 'btn-primary',
      action: onRefresh
    },
    {
      title: 'Export Data',
      icon: FaDownload,
      color: 'btn-secondary',
      action: handleExportData
    },
    {
      title: 'System Settings',
      icon: FaCog,
      color: 'btn-accent',
      action: handleSystemSettings
    }
  ];

  return (
    <div className="card bg-base-200 shadow-lg">
      <div className="card-body">
        <h2 className="card-title">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className={`btn btn-sm ${action.color} w-full`}
            >
              <action.icon className="mr-2" />
              {action.title}
            </button>
          ))}
        </div>
        
        <div className="divider">System Info</div>
        
        <div className="text-sm space-y-1 text-base-content/70">
          <p>Server Status: <span className="text-success font-medium">Online</span></p>
          <p>Last Updated: <span className="font-medium">{new Date().toLocaleString()}</span></p>
          <p>Version: <span className="font-medium">1.0.0</span></p>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
