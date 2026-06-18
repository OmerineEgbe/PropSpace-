import { Activity, CheckCircle2, Home, KeyRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DashboardCard } from '../components/DashboardCard';
import { ErrorState } from '../components/ErrorState';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { getApiError } from '../services/api';
import { getDashboardStats } from '../services/propertyService';
import { DashboardStats } from '../types';

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch((err) => setError(getApiError(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;
  if (error) return <ErrorState message={error} />;

  return (
    <section>
      <h2 className="text-3xl font-extrabold text-secondary">Dashboard</h2>
      <p className="mt-2 text-slate-600">Overview of your PropSpace portfolio.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard label="Total Listings" value={stats?.totalListings || 0} icon={Home} />
        <DashboardCard label="Active Listings" value={stats?.activeListings || 0} icon={CheckCircle2} />
        <DashboardCard label="Properties Sold" value={stats?.propertiesSold || 0} icon={KeyRound} />
        <DashboardCard label="Recent Activities" value={stats?.recentActivities || 0} icon={Activity} />
      </div>
    </section>
  );
}
