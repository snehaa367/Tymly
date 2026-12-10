import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ScheduleProvider } from './context/ScheduleContext';

// Layout
import { DashboardLayout } from './components/layout/DashboardLayout';

// Public Pages
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { RoleSelectPage } from './pages/auth/RoleSelectPage';

// Dashboard & App Pages
import { DashboardRouter } from './pages/dashboards/DashboardRouter';
import { TimetablePage } from './pages/timetable/TimetablePage';
import { CalendarPage } from './pages/calendar/CalendarPage';
import { RemindersPage } from './pages/reminders/RemindersPage';
import { AttendancePage } from './pages/attendance/AttendancePage';
import { LeaveManagementPage } from './pages/leaves/LeaveManagementPage';
import { CommunityPage } from './pages/community/CommunityPage';
import { AnnouncementsPage } from './pages/announcements/AnnouncementsPage';
import { ReportsPage } from './pages/reports/ReportsPage';
import { SettingsPage } from './pages/settings/SettingsPage';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScheduleProvider>
          {/* Toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#FFFFFF',
                color: '#20243A',
                border: '1px solid #EAECF2',
                borderRadius: '16px',
                fontSize: '13px',
                fontWeight: '500',
                boxShadow: '0 12px 32px -4px rgba(16, 24, 40, 0.1)',
                padding: '12px 16px',
              },
            }}
          />

          <Routes>
            {/* Public Marketing & Auth */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/role-select" element={<RoleSelectPage />} />

            {/* Dashboard Workspace */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardRouter />} />
              <Route path="/timetable" element={<TimetablePage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/reminders" element={<RemindersPage />} />
              <Route path="/attendance" element={<AttendancePage />} />
              <Route path="/leaves" element={<LeaveManagementPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ScheduleProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

