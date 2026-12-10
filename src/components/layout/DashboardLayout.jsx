import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

export const DashboardLayout = ({ title }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  // Dynamic title based on route if not provided
  const getPageTitle = () => {
    if (title) return title;
    const path = location.pathname.replace('/', '');
    switch (path) {
      case 'dashboard':
        return 'Overview & Dashboard';
      case 'timetable':
        return 'Timetable & Conflict Detection';
      case 'calendar':
        return 'Academic Calendar & Events';
      case 'reminders':
        return 'Intelligent Lecture Reminders';
      case 'attendance':
        return 'Attendance Analytics & Registry';
      case 'leaves':
        return 'Leave Applications & Approvals';
      case 'community':
        return 'Academic Community & Discussions';
      case 'announcements':
        return 'Institutional Announcements & Bulletins';
      case 'reports':
        return 'Academic Reports & Productivity Metrics';
      case 'settings':
        return 'Preferences & System Settings';
      default:
        return 'TYMLY Workspace';
    }
  };

  return (
    <div className="min-h-screen bg-tymly-bg flex">
      {/* Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        toggleCollapse={() => setIsCollapsed(!isCollapsed)}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        <TopHeader title={getPageTitle()} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

