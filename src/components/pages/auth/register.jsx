import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User } from 'lucide-react';
import Button from '../../ui/buttons';
import Input from '../../ui/input';
import AuthShell from './AuthShell';

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Full name is required';
    if (!email) {
      nextErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nextErrors.email = 'Invalid email address';
    }
    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) navigate('/');
  };

  return (
    <AuthShell
      badge="Get started"
      title="Create account"
      subtitle={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </>
      }
      footer={
        <p className="text-center">
          By registering you agree to our{' '}
          <span className="text-primary">Terms</span> and{' '}
          <span className="text-primary">Privacy Policy</span>.
        </p>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          id="register-name"
          label="Full name"
          placeholder="Vraj Makvana"
          leadingIcon={<User size={16} strokeWidth={1.5} />}
          color="primary"
          size="md"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <Input
          id="register-email"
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
          id="register-password"
          type="password"
          label="Password"
          placeholder="Create a password"
          leadingIcon={<Lock size={16} strokeWidth={1.5} />}
          color="primary"
          size="md"
          helperText="8+ characters with letters and numbers"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Button type="submit" fullWidth size="lg" intent="primary" rounded="full">
          Create account
        </Button>
      </form>
    </AuthShell>
  );
};

export default Register;
