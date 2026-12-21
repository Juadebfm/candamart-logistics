import { Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface InputFieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  icon: string;
  rightElement?: React.ReactNode;
}

interface InfoBannerProps {
  message: string;
  type?: 'info' | 'error' | 'warning' | 'success';
}

interface LoginFormProps {
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  showPassword: boolean;
  setShowPassword: (val: boolean) => void;
  isLoading: boolean;
  errorMessage: string | null;
  onSubmit: (e: React.FormEvent) => void;
  onForgotPassword: () => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const InfoBanner: React.FC<InfoBannerProps> = ({ message, type = 'info' }) => {
  const getStyles = () => {
    switch (type) {
      case 'error':
        return {
          bg: 'bg-red-50 border border-red-200',
          text: 'text-red-800',
          icon: 'lucide:alert-circle',
          iconColor: 'text-red-600',
        };
      case 'warning':
        return {
          bg: 'bg-amber-50 border border-amber-200',
          text: 'text-amber-800',
          icon: 'lucide:alert-triangle',
          iconColor: 'text-amber-600',
        };
      case 'success':
        return {
          bg: 'bg-emerald-50 border border-emerald-200',
          text: 'text-emerald-800',
          icon: 'lucide:check-circle',
          iconColor: 'text-emerald-600',
        };
      case 'info':
      default:
        return {
          bg: 'bg-secondary',
          text: 'text-secondary-foreground',
          icon: 'lucide:shield',
          iconColor: 'text-primary',
        };
    }
  };

  const styles = getStyles();

  return (
    <div className={`rounded-lg p-3.5 flex gap-3 items-start transition-all duration-300 ${styles.bg}`}>
      <Icon icon={styles.icon} className={`text-lg shrink-0 mt-0.5 ${styles.iconColor}`} />
      <p className={`text-xs leading-relaxed font-medium ${styles.text}`}>{message}</p>
    </div>
  );
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  type,
  value,
  onChange,
  placeholder,
  icon,
  rightElement,
}) => {
  return (
    <label className="block text-sm font-semibold text-foreground">
      {label}
      <div className="mt-2 relative">
        <Icon icon={icon} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-lg" />
        <Input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="h-12 w-full rounded-lg border border-input pl-11 pr-11 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
    </label>
  );
};

const BrandSidebar: React.FC = () => {
  return (
    <section className="hidden md:flex md:w-5/12 bg-primary text-primary-foreground p-10 lg:p-14 flex-col justify-between overflow-hidden relative">
      {/* Decorative background glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-accent opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-accent opacity-10 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold text-xl shadow-sm">
            C
          </div>
          <div>
            <p className="font-heading font-bold tracking-wide">CADNA MART</p>
            <p className="text-xs opacity-80 font-medium">Logistics Portal</p>
          </div>
        </div>

        <div className="mt-24">
          <div className="h-14 w-14 rounded-xl bg-card/10 backdrop-blur-md text-white flex items-center justify-center shadow-inner">
            <Icon icon="lucide:route" className="text-3xl" />
          </div>
          <h1 className="mt-6 text-3xl lg:text-4xl font-heading font-bold text-balance leading-tight">
            Smarter logistics.<br />Seamless deliveries.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-85">
            Manage pickups, optimize delivery routes and coordinate automotive spare parts deliveries across the CADNA MART network.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3.5 text-white border border-white/10 hover:bg-card/15 transition-all">
              <Icon icon="lucide:map-pin" className="text-xl text-accent" />
              <p className="mt-3 text-xs font-semibold">Lagos operations</p>
            </div>
            <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3.5 text-white border border-white/10 hover:bg-card/15 transition-all">
              <Icon icon="lucide:shield" className="text-xl text-accent" />
              <p className="mt-3 text-xs font-semibold">Role-aware access</p>
            </div>
            <div className="rounded-xl bg-card/10 backdrop-blur-sm p-3.5 text-white border border-white/10 hover:bg-card/15 transition-all">
              <Icon icon="lucide:activity" className="text-xl text-accent" />
              <p className="mt-3 text-xs font-semibold">Secure workflows</p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs opacity-75 relative z-10">
        Internal operations access · Illustrative prototype
      </p>
    </section>
  );
};

const LoginForm: React.FC<LoginFormProps> = ({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  isLoading,
  errorMessage,
  onSubmit,
  onForgotPassword,
}) => {
  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5">
      {errorMessage && (
        <InfoBanner message={errorMessage} type="error" />
      )}

      <InputField
        label="Work email address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="name@cadnamart.com"
        icon="lucide:mail"
      />

      <InputField
        label="Password"
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        icon="lucide:lock"
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="text-muted-foreground hover:text-foreground transition-colors p-1 focus:outline-none"
          >
            <Icon icon={showPassword ? 'lucide:eye-off' : 'lucide:eye'} className="text-lg" />
          </button>
        }
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-sm font-semibold text-primary hover:underline focus:outline-none"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
            Verifying credentials...
          </>
        ) : (
          'Sign In'
        )}
      </button>
    </form>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const Login: React.FC = () => {
  // State variables
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Prototype flow states
  const [step, setStep] = useState<'login' | 'mfa' | 'success'>('login');
  const [mfaCode, setMfaCode] = useState<string>('');
  const [mfaError, setMfaError] = useState<string | null>(null);

  // Event Handlers
  const handleForgotPassword = () => {
    alert(
      `Password recovery instructions have been simulated for: ${
        email || 'your registered work email'
      }`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both your work email and password.');
      return;
    }

    setIsLoading(true);

    // Simulate API authentication call
    setTimeout(() => {
      setIsLoading(false);

      const lowerEmail = email.toLowerCase().trim();

      if (lowerEmail === 'error@cadnamart.com') {
        setErrorMessage('A secure connection could not be established. Please check your network and try again.');
      } else if (lowerEmail === 'restricted@cadnamart.com') {
        setErrorMessage('Access restricted. This account does not have active logistics portal permissions.');
      } else if (lowerEmail === 'invalid@cadnamart.com') {
        setErrorMessage('Invalid email or password. Please check your credentials and try again.');
      } else {
        // Successful credentials check -> Proceed to MFA step
        setStep('mfa');
      }
    }, 1500);
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMfaError(null);

    if (mfaCode.length !== 6 || !/^\d+$/.test(mfaCode)) {
      setMfaError('Please enter a valid 6-digit verification code.');
      return;
    }

    setIsLoading(true);

    // Simulate MFA verification
    setTimeout(() => {
      setIsLoading(false);
      if (mfaCode === '000000') {
        setMfaError('Verification code expired. Please request a new code.');
      } else {
        setStep('success');
      }
    }, 1200);
  };

  const handleResetDemo = () => {
    setEmail('');
    setPassword('');
    setMfaCode('');
    setErrorMessage(null);
    setMfaError(null);
    setStep('login');
  };

  const fillDemoCredentials = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('••••••••••••');
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans">
      {/* Injecting custom CSS variables to guarantee exact theme colors */}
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
        }
      `}</style>

      <div className="flex flex-1">
        {/* Left Brand Sidebar */}
        <BrandSidebar />

        {/* Right Main Content Area */}
        <main className="flex-1 flex items-center justify-center p-6 md:p-10 bg-background">
          <div className="w-full max-w-md">
            
            {/* Mobile Header */}
            <div className="md:hidden flex items-center gap-3 mb-10">
              <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
                C
              </div>
              <div>
                <p className="font-heading font-bold text-foreground">CADNA MART</p>
                <p className="text-xs text-muted-foreground">Logistics Portal</p>
              </div>
            </div>

            {/* Step 1: Login Form */}
            {step === 'login' && (
              <>
                <p className="text-xs font-bold text-primary tracking-wider uppercase">
                  AUTHORIZED PERSONNEL ONLY
                </p>
                <h1 className="mt-2 text-2xl font-heading font-bold text-foreground">
                  Welcome back
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Sign in to your CADNA MART Logistics Portal account.
                </p>

                <div className="mt-6">
                  <InfoBanner message="Access is restricted to authorized CADNA MART logistics personnel." />
                </div>

                <LoginForm
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                  showPassword={showPassword}
                  setShowPassword={setShowPassword}
                  isLoading={isLoading}
                  errorMessage={errorMessage}
                  onSubmit={handleSubmit}
                  onForgotPassword={handleForgotPassword}
                />

                {/* Demo Helper Panel */}
                <div className="mt-6 rounded-lg border border-border p-4 bg-slate-50/50">
                  <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                    <Icon icon="lucide:info" className="text-primary text-sm" />
                    Prototype Interactive States:
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Click any scenario below to pre-fill the form and test different flows:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => fillDemoCredentials('driver@cadnamart.com')}
                      className="px-2 py-1 bg-white border border-border rounded text-[11px] font-medium text-foreground hover:border-primary transition-colors"
                    >
                      Success / MFA Flow
                    </button>
                    <button
                      onClick={() => fillDemoCredentials('invalid@cadnamart.com')}
                      className="px-2 py-1 bg-white border border-border rounded text-[11px] font-medium text-foreground hover:border-primary transition-colors"
                    >
                      Invalid Credentials
                    </button>
                    <button
                      onClick={() => fillDemoCredentials('restricted@cadnamart.com')}
                      className="px-2 py-1 bg-white border border-border rounded text-[11px] font-medium text-foreground hover:border-primary transition-colors"
                    >
                      Restricted Access
                    </button>
                    <button
                      onClick={() => fillDemoCredentials('error@cadnamart.com')}
                      className="px-2 py-1 bg-white border border-border rounded text-[11px] font-medium text-foreground hover:border-primary transition-colors"
                    >
                      Network Error
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Step 2: MFA Verification */}
            {step === 'mfa' && (
              <div className="animate-fadeIn">
                <button
                  onClick={() => setStep('login')}
                  className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-6"
                >
                  <Icon icon="lucide:arrow-left" />
                  Back to login
                </button>

                <p className="text-xs font-bold text-primary tracking-wider uppercase">
                  SECURITY VERIFICATION
                </p>
                <h1 className="mt-2 text-2xl font-heading font-bold text-foreground">
                  Enter Verification Code
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  We've sent a 6-digit verification code to <span className="font-semibold text-foreground">{email}</span>.
                </p>

                {mfaError && (
                  <div className="mt-4">
                    <InfoBanner message={mfaError} type="error" />
                  </div>
                )}

                <form onSubmit={handleMfaSubmit} className="mt-6 space-y-5">
                  <label className="block text-sm font-semibold text-foreground">
                    Verification Code
                    <div className="mt-2 relative">
                      <Icon icon="lucide:key-round" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-lg" />
                      <Input
                        type="text"
                        maxLength={6}
                        value={mfaCode}
                        onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                        placeholder="000000"
                        className="h-12 w-full rounded-lg border border-input pl-11 pr-3 text-sm tracking-[0.5em] font-mono text-center focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </label>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
                        Verifying...
                      </>
                    ) : (
                      'Verify & Sign In'
                    )}
                  </button>
                </form>

                <div className="mt-6 rounded-lg border border-border p-4 bg-slate-50/50">
                  <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                    <Icon icon="lucide:info" className="text-primary text-sm" />
                    MFA Demo Helper:
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Enter any 6-digit code to succeed, or enter <span className="font-mono font-semibold text-foreground">000000</span> to simulate an expired code error.
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Success State */}
            {step === 'success' && (
              <div className="text-center py-8 animate-scaleIn">
                <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Icon icon="lucide:check" className="text-3xl" />
                </div>
                <h1 className="text-2xl font-heading font-bold text-foreground">
                  Authentication Successful
                </h1>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
                  Welcome to the CADNA MART Logistics Portal. You are now securely signed in as <span className="font-semibold text-foreground">{email}</span>.
                </p>

                <div className="mt-8 space-y-3">
                  <button
                    onClick={() => alert('Redirecting to Logistics Dashboard...')}
                    className="min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md hover:bg-primary/90 transition-all"
                  >
                    Go to Dashboard
                  </button>
                  <button
                    onClick={handleResetDemo}
                    className="min-h-11 w-full rounded-lg border border-border bg-background text-foreground text-sm font-semibold hover:bg-slate-50 transition-all"
                  >
                    Reset Demo / Sign Out
                  </button>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground border-t border-border pt-6">
              <span>© 2025 CADNA MART</span>
              <a href="#privacy" className="hover:underline">Privacy</a>
              <a href="#terms" className="hover:underline">Terms</a>
              <a href="#support" className="hover:underline">Contact support</a>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Login;