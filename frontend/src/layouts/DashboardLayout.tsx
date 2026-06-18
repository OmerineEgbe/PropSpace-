import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

export function DashboardLayout() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-page lg:flex">
      <Sidebar />
      <div className="flex-1">
        <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-slate-500">Welcome back</p>
          <h1 className="text-2xl font-extrabold text-secondary">{user?.username}</h1>
        </header>
        <main className="page-transition mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
