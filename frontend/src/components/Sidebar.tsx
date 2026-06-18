import { Building2, Home, LayoutDashboard, LogOut, PlusCircle, Settings, UserRound } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-blue-50 text-primary' : 'text-slate-600 hover:bg-slate-100 hover:text-secondary'}`;

export function Sidebar() {
  const { logout } = useAuth();
  return (
    <aside className="border-r border-slate-200 bg-white p-4 lg:min-h-screen lg:w-72">
      <div className="mb-6 flex items-center gap-2 text-xl font-extrabold text-secondary">
        <Building2 className="h-7 w-7 text-primary" aria-hidden="true" />
        PropSpace
      </div>
      <nav className="grid gap-1">
        <NavLink className={itemClass} to="/dashboard" end><LayoutDashboard className="h-5 w-5" />Dashboard</NavLink>
        <NavLink className={itemClass} to="/dashboard/listings"><Home className="h-5 w-5" />My Listings</NavLink>
        <NavLink className={itemClass} to="/dashboard/properties/new"><PlusCircle className="h-5 w-5" />Add Property</NavLink>
        <NavLink className={itemClass} to="/dashboard/profile"><UserRound className="h-5 w-5" />Profile Settings</NavLink>
        <NavLink className={itemClass} to="/properties"><Settings className="h-5 w-5" />Browse Properties</NavLink>
        <button type="button" onClick={logout} className="flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-secondary">
          <LogOut className="h-5 w-5" />Logout
        </button>
      </nav>
    </aside>
  );
}
