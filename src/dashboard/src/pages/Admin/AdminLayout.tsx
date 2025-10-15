import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../components/admin/Sidebar';
import { ToastProvider } from '../../components/admin/Toast';

export function AdminLayout() {
  return (
    <ToastProvider>
      <div className="flex h-screen bg-gray-100 dark:bg-slate-800">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </ToastProvider>
  );
}
