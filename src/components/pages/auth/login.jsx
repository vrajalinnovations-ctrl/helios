import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import Button from '../../ui/buttons';
import Input from '../../ui/input';
import AuthShell from './AuthShell';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!email) {
      nextErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = 'Invalid email address';
    }
    if (!password) nextErrors.password = 'Password is required';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) navigate('/');
  };

  return (
    <AuthShell
      badge="Admin portal"
      title="Welcome back"
      subtitle={
        <>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary font-medium hover:underline">
            Create one free
          </Link>
        </>
      }
      footer={
        <p className="text-center">
          By signing in you agree to our{' '}
          <span className="text-primary">Terms</span> and{' '}
          <span className="text-primary">Privacy Policy</span>.
        </p>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          id="login-email"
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
        <Input
          id="login-password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          leadingIcon={<Lock size={16} strokeWidth={1.5} />}
          color="primary"
          size="md"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" fullWidth size="lg" intent="primary" rounded="full">
          Sign in
        </Button>
      </form>
    </AuthShell>
  );
};

export default Login;
