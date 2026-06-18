import { FormEvent, useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { ErrorState } from '../components/ErrorState';
import { InputField } from '../components/InputField';
import { NotificationToast } from '../components/NotificationToast';
import { useAuth } from '../context/AuthContext';
import { getApiError } from '../services/api';
import { changePassword, updateProfile } from '../services/userService';
import { isStrongPassword, validateEmail, validateUrl } from '../validators/forms';

export function ProfileSettingsPage() {
  const { user, refreshUser } = useAuth();
  const [profile, setProfile] = useState({ username: '', email: '', phoneNumber: '', avatar: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [toast, setToast] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({
        username: user.username || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        avatar: user.avatar || ''
      });
    }
  }, [user]);

  async function submitProfile(event: FormEvent) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!profile.username.trim()) nextErrors.username = 'Username is required.';
    if (!validateEmail(profile.email)) nextErrors.email = 'Enter a valid email.';
    if (profile.avatar && !validateUrl(profile.avatar)) nextErrors.avatar = 'Enter a valid avatar URL.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoadingProfile(true);
    setApiError('');
    try {
      await updateProfile(profile);
      await refreshUser();
      setToast('Profile updated.');
    } catch (err) {
      setApiError(getApiError(err));
    } finally {
      setLoadingProfile(false);
    }
  }

  async function submitPassword(event: FormEvent) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!passwords.currentPassword) nextErrors.currentPassword = 'Current password is required.';
    if (!isStrongPassword(passwords.newPassword)) nextErrors.newPassword = 'Use at least 8 characters with letters and numbers.';
    if (passwords.newPassword !== passwords.confirmPassword) nextErrors.confirmPassword = 'Passwords must match.';
    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoadingPassword(true);
    setApiError('');
    try {
      await changePassword(passwords);
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setToast('Password changed.');
    } catch (err) {
      setApiError(getApiError(err));
    } finally {
      setLoadingPassword(false);
    }
  }

  return (
    <section>
      <NotificationToast message={toast} onClose={() => setToast('')} />
      <h2 className="text-3xl font-extrabold text-secondary">Profile Settings</h2>
      <p className="mt-2 text-slate-600">Manage personal information and account security.</p>
      {apiError ? <div className="my-5"><ErrorState message={apiError} /></div> : null}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <form onSubmit={submitProfile} className="space-y-4 rounded-xl bg-white p-6 shadow-soft">
          <h3 className="text-xl font-bold text-secondary">Personal Information</h3>
          <InputField label="Username" value={profile.username} error={errors.username} onChange={(event) => setProfile({ ...profile, username: event.target.value })} />
          <InputField label="Email" value={profile.email} error={errors.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} />
          <InputField label="Phone Number" value={profile.phoneNumber} onChange={(event) => setProfile({ ...profile, phoneNumber: event.target.value })} />
          <InputField label="Avatar URL" value={profile.avatar} error={errors.avatar} onChange={(event) => setProfile({ ...profile, avatar: event.target.value })} />
          <Button type="submit" loading={loadingProfile}>Save Profile</Button>
        </form>
        <form onSubmit={submitPassword} className="space-y-4 rounded-xl bg-white p-6 shadow-soft">
          <h3 className="text-xl font-bold text-secondary">Security</h3>
          <InputField label="Current Password" type="password" value={passwords.currentPassword} error={passwordErrors.currentPassword} onChange={(event) => setPasswords({ ...passwords, currentPassword: event.target.value })} />
          <InputField label="New Password" type="password" value={passwords.newPassword} error={passwordErrors.newPassword} onChange={(event) => setPasswords({ ...passwords, newPassword: event.target.value })} />
          <InputField label="Confirm Password" type="password" value={passwords.confirmPassword} error={passwordErrors.confirmPassword} onChange={(event) => setPasswords({ ...passwords, confirmPassword: event.target.value })} />
          <Button type="submit" loading={loadingPassword}>Change Password</Button>
        </form>
      </div>
    </section>
  );
}
