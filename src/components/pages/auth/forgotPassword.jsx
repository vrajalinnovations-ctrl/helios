import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import Button from '../../ui/buttons';
import Input from '../../ui/input';
import AuthShell from './AuthShell';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email) {
      nextErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = 'Invalid email address';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) navigate('/verify-email');
  };

  return (
    <AuthShell
      badge="Recovery"
      title="Forgot password"
      subtitle="Enter your email address and we will send you a verification code."
      backTo="/login"
      backLabel="Back to sign in"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          id="forgot-email"
          type="email"
          label="Email address"
          placeholder="admin@domain.com"
          leadingIcon={<Mail size={16} strokeWidth={1.5} />}
          color="primary"
          size="md"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Button type="submit" fullWidth size="lg" intent="primary" rounded="full">
          Send recovery code
        </Button>
      </form>
    </AuthShell>
  );
};

export default ForgotPassword;
