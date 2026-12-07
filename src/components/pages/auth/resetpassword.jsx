import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Button from '../../ui/buttons';
import Input from '../../ui/input';
import AuthShell from './AuthShell';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) navigate('/login');
  };

  return (
    <AuthShell
      badge="Security"
      title="Reset password"
      subtitle="Choose a new strong password for your workspace account."
      backTo="/login"
      backLabel="Back to sign in"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          id="reset-password"
          type="password"
          label="New password"
          placeholder="Enter new password"
          leadingIcon={<Lock size={16} strokeWidth={1.5} />}
          color="primary"
          size="md"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Input
          id="reset-confirm"
          type="password"
          label="Confirm password"
          placeholder="Confirm new password"
          leadingIcon={<Lock size={16} strokeWidth={1.5} />}
          color="primary"
          size="md"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />
        <Button type="submit" fullWidth size="lg" intent="primary" rounded="full">
          Reset password
        </Button>
      </form>
    </AuthShell>
  );
};

export default ResetPassword;
