import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Button from '../../ui/buttons';
import AuthShell from './AuthShell';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (!/^[0-9]*$/.test(value)) return;
    const nextCode = [...code];
    nextCode[index] = value;
    setCode(nextCode);
    setError('');
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.join('').length === 6) {
      navigate('/reset-password');
    } else {
      setError('Please enter all 6 digits');
    }
  };

  return (
    <AuthShell
      title="Verify your email"
      subtitle="Enter the 6-digit verification code sent to your inbox."
      backTo="/login"
      backLabel="Back to sign in"
      centered
      footer={
        <p className="text-center">
          Didn&apos;t receive a code?{' '}
          <button
            type="button"
            onClick={() => setError('')}
            className="text-primary font-medium hover:underline cursor-pointer"
          >
            Resend code
          </button>
        </p>
      }
    >
      <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center mx-auto">
        <CheckCircle2 size={24} strokeWidth={1.5} />
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex gap-2 justify-center">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              aria-label={`Verification digit ${index + 1}`}
              className={`w-11 h-12 text-center text-lg font-mono font-semibold rounded-xl border outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30 ${
                error
                  ? 'border-rose-500'
                  : 'bg-zinc-50 dark:bg-white/5 border-zinc-950/10 dark:border-white/15 text-zinc-900 dark:text-zinc-100'
              }`}
            />
          ))}
        </div>

        {error && <p className="text-rose-500 text-xs">{error}</p>}

        <Button type="submit" fullWidth size="lg" intent="primary" rounded="full">
          Verify code
        </Button>
      </form>
    </AuthShell>
  );
};

export default VerifyEmail;
