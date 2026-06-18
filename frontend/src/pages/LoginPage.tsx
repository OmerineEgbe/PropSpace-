import { Eye, EyeOff } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { InputField } from '../components/InputField';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../validators/forms';

export function LoginPage() {
  const { login, user, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    const errors: Record<string, string> = {};
    if (!validateEmail(email)) errors.email = 'Enter a valid email.';
    if (!password) errors.password = 'Password is required.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;
    setLoading(true);
    try {
      await login(email, password, remember);
      const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner">
          <h1 className="page-banner-title">Welcome back</h1>
          <p className="page-banner-sub">Log in to manage your property portfolio.</p>
        </div>
      </div>
      <section className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <form onSubmit={submit} className="rounded-2xl bg-white p-8 shadow-soft">
          {error ? <div className="mb-4"><ErrorState message={error} /></div> : null}
          <div className="space-y-4">
            <InputField label="Email" value={email} error={fieldErrors.email} onChange={(event) => setEmail(event.target.value)} />
            <div className="relative">
              <InputField label="Password" type={showPassword ? 'text' : 'password'} value={password} error={fieldErrors.password} onChange={(event) => setPassword(event.target.value)} />
              <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-9 rounded p-2 text-slate-500 hover:bg-slate-100" aria-label="Toggle password visibility">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-primary" />
              Remember me
            </label>
            <Button type="submit" className="w-full" loading={loading}>Login</Button>
          </div>
          <p className="mt-5 text-center text-sm text-slate-600">No account? <Link className="font-semibold text-primary" to="/register">Create one</Link></p>
        </form>
      </section>
    </>
  );
}

