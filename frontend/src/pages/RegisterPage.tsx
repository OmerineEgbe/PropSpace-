import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { InputField } from '../components/InputField';
import { useAuth } from '../context/AuthContext';
import { isStrongPassword, validateEmail } from '../validators/forms';

export function RegisterPage() {
  const { register, user, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(event: FormEvent) {
    event.preventDefault();
    const errors: Record<string, string> = {};
    if (!form.username.trim()) errors.username = 'Username is required.';
    if (!validateEmail(form.email)) errors.email = 'Enter a valid email.';
    if (!isStrongPassword(form.password)) errors.password = 'Use at least 8 characters with letters and numbers.';
    if (form.password !== form.confirmPassword) errors.confirmPassword = 'Passwords must match.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard', { replace: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="page-banner">
        <div className="page-banner-inner">
          <h1 className="page-banner-title">Create your account</h1>
          <p className="page-banner-sub">Register to list, update, and manage properties.</p>
        </div>
      </div>
      <section className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <form onSubmit={submit} className="rounded-2xl bg-white p-8 shadow-soft">
          {error ? <div className="mb-4"><ErrorState message={error} /></div> : null}
          <div className="space-y-4">
            <InputField label="Username" value={form.username} error={fieldErrors.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />
            <InputField label="Email" value={form.email} error={fieldErrors.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            <InputField label="Password" type="password" value={form.password} error={fieldErrors.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
            <InputField label="Confirm Password" type="password" value={form.confirmPassword} error={fieldErrors.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} />
            <Button type="submit" className="w-full" loading={loading}>Register</Button>
          </div>
          <p className="mt-5 text-center text-sm text-slate-600">Already registered? <Link className="font-semibold text-primary" to="/login">Login</Link></p>
        </form>
      </section>
    </>
  );
}

