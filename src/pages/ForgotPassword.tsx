import { Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: string;
  error?: string;
  disabled?: boolean;
}

interface FeedbackMessageProps {
  status: 'idle' | 'loading' | 'success' | 'error';
  errorMessage?: string;
}

interface RecoveryFormProps {
  email: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  errorMessage: string;
  simulateNetworkError: boolean;
  setSimulateNetworkError: (val: boolean) => void;
  onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onBackToSignIn: () => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const ThemeStyles: React.FC = () => (
  <style>{`
    :root {
      --background: #FFFFFF;
      --foreground: #111827;
      --primary: #5B35F5;
      --primary-foreground: #FFFFFF;
      --secondary: #F6F2FF;
      --secondary-foreground: #24134F;
      --tertiary: #16A34A;
      --muted: #F6F2FF;
      --muted-foreground: #617188;
      --accent: #FCE7F3;
      --accent-foreground: #24134F;
      --card: #FFFFFF;
      --card-foreground: #111827;
      --destructive: #DC2626;
      --border: #E5E7EB;
      --input: #E5E7EB;
      --ring: #5B35F5;
      --radius: 0.75rem;
      --font-sans: Inter, sans-serif;
      --font-heading: Inter, sans-serif;
      --font-mono: JetBrains Mono, monospace;
      --shadow-offset-x: 0;
      --shadow-offset-y: 10;
      --shadow-blur: 30;
      --shadow-spread: -8;
      --shadow-color: rgba(15, 23, 42, 0.12);
      --tertiary-foreground: #272727;
      --destructive-foreground: #FFFFFF;
      --secondary-text: #787580;
      --accent-text: #84717C;
      --destructive-text: #DC2626;
      --info: #2563EB;
      --info-foreground: #FFFFFF;
      --warning: #D97706;
      --warning-foreground: #FFFFFF;
      --success: #16A34A;
      --success-foreground: #FFFFFF;
      --inactive: #617188;
      --focus-ring: #5B35F5;
    }
    .bg-card { color: var(--card-foreground); background-color: var(--card); }
    .bg-primary { color: var(--primary-foreground); background-color: var(--primary); }
    .bg-secondary { color: var(--secondary-foreground); background-color: var(--secondary); }
    .text-primary { color: var(--primary-text, var(--primary)); }
    .text-secondary { color: var(--secondary-text, var(--secondary)); }
    .text-destructive { color: var(--destructive-text, var(--destructive)); }
  `}</style>
);

const BrandPanel: React.FC = () => {
  return (
    <section className="hidden md:flex bg-primary text-primary-foreground p-14 flex-col justify-between h-full">
      <div className="flex gap-3 items-center">
        <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold text-lg shadow-sm">
          C
        </div>
        <p className="font-heading font-bold tracking-wider">CADNA MART</p>
      </div>
      <div>
        <Icon icon="lucide:lock-keyhole" className="text-5xl text-white mb-6" />
        <h1 className="text-3xl font-heading font-bold leading-tight">Restore access safely.</h1>
        <p className="mt-4 text-sm opacity-85 max-w-md leading-relaxed">
          Password recovery protects personnel identities and never reveals whether an account exists.
        </p>
      </div>
      <p className="text-xs opacity-70 tracking-wide">Internal personnel access</p>
    </section>
  );
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  icon,
  error,
  disabled,
}) => {
  return (
    <label className="mt-7 block text-sm font-semibold text-foreground">
      {label}
      <div className="relative mt-2">
        <Icon
          icon={icon}
          className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
            error ? 'text-destructive' : 'text-muted-foreground'
          }`}
        />
        <Input
          type="email"
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`h-12 w-full rounded-lg border pl-10 pr-3 text-foreground bg-background transition-all duration-200 focus:outline-none focus:ring-2 ${
            error
              ? 'border-destructive focus:ring-destructive/20'
              : 'border-input focus:ring-primary/20 focus:border-primary'
          }`}
          placeholder={placeholder}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-destructive font-medium flex items-center gap-1">
          <Icon icon="lucide:alert-circle" className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </label>
  );
};

const FeedbackMessage: React.FC<FeedbackMessageProps> = ({ status, errorMessage }) => {
  if (status === 'success') {
    return (
      <div className="mt-5 rounded-lg bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 flex items-start gap-3 animate-fadeIn">
        <Icon icon="lucide:check-circle" className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Reset link sent!</p>
          <p className="text-xs text-emerald-700 mt-1 leading-relaxed">
            If an account exists for that email, you will receive password reset instructions shortly.
          </p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mt-5 rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-destructive flex items-start gap-3 animate-fadeIn">
        <Icon icon="lucide:alert-circle" className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Request Failed</p>
          <p className="text-xs text-red-700 mt-1 leading-relaxed">
            {errorMessage || 'Something went wrong. Please check your connection and try again.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-lg bg-secondary p-3.5 text-xs text-secondary-foreground leading-relaxed">
      For privacy, this request uses the same response whether or not an eligible account is associated with the email address.
    </div>
  );
};

const RecoveryForm: React.FC<RecoveryFormProps> = ({
  email,
  status,
  errorMessage,
  simulateNetworkError,
  setSimulateNetworkError,
  onEmailChange,
  onSubmit,
  onBackToSignIn,
}) => {
  return (
    <div className="w-full max-w-md">
      {/* Mobile Logo */}
      <div className="md:hidden flex gap-3 items-center mb-10">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
          C
        </div>
        <p className="font-heading font-bold">CADNA MART</p>
      </div>

      <h1 className="text-2xl font-heading font-bold text-foreground">Forgot your password?</h1>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Enter your registered work email address to request password reset instructions.
      </p>

      <form onSubmit={onSubmit} noValidate>
        <InputField
          label="Work email address"
          value={email}
          onChange={onEmailChange}
          placeholder="name@cadnamart.com"
          icon="lucide:mail"
          error={status === 'error' && errorMessage.includes('email') ? errorMessage : undefined}
          disabled={status === 'loading'}
        />

        {/* Simulation Toggle Switch */}
        <div className="mt-4 flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
          <span className="text-xs font-medium text-slate-600">Simulate Network Failure</span>
          <button
            type="button"
            onClick={() => setSimulateNetworkError(!simulateNetworkError)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              simulateNetworkError ? 'bg-primary' : 'bg-slate-200'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                simulateNetworkError ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              Sending Request...
            </>
          ) : (
            'Send Reset Link'
          )}
        </button>
      </form>

      <FeedbackMessage status={status} errorMessage={errorMessage} />

      <button
        onClick={onBackToSignIn}
        className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus:outline-none"
      >
        <Icon icon="lucide:arrow-left" className="w-4 h-4" />
        Back to Sign In
      </button>

      <p className="mt-8 text-xs text-muted-foreground leading-relaxed border-t border-slate-100 pt-4">
        Network failure, invalid email and loading states are included as reusable form feedback patterns. Use the toggle above to test different outcomes.
      </p>
    </div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [simulateNetworkError, setSimulateNetworkError] = useState<boolean>(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    // Clear error state when user starts typing again
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!email.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Simulate API call
    setTimeout(() => {
      if (simulateNetworkError) {
        setStatus('error');
        setErrorMessage('A network error occurred. Please check your connection and try again.');
      } else {
        setStatus('success');
      }
    }, 1500);
  };

  const handleBackToSignIn = () => {
    // Reset form states to simulate navigating back or starting fresh
    setEmail('');
    setStatus('idle');
    setErrorMessage('');
    alert('Navigating back to Sign In screen...');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans antialiased">
      <ThemeStyles />
      <main className="flex-1 grid md:grid-cols-2">
        {/* Left Panel - Brand Showcase */}
        <BrandPanel />

        {/* Right Panel - Recovery Form */}
        <section className="flex items-center justify-center p-6 md:p-12 bg-background">
          <RecoveryForm
            email={email}
            status={status}
            errorMessage={errorMessage}
            simulateNetworkError={simulateNetworkError}
            setSimulateNetworkError={setSimulateNetworkError}
            onEmailChange={handleEmailChange}
            onSubmit={handleSubmit}
            onBackToSignIn={handleBackToSignIn}
          />
        </section>
      </main>
    </div>
  );
};

export default ForgotPassword;