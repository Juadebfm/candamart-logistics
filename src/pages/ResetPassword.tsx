import { Input } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  show: boolean;
  onToggleShow: () => void;
  id: string;
}

interface PasswordStrengthMeterProps {
  strength: number;
  rules: {
    length: boolean;
    mixedCase: boolean;
    numberOrSymbol: boolean;
    notCommon: boolean;
  };
}

// --- HELPER SUB-COMPONENTS ---

const BrandSidebar: React.FC = () => {
  return (
    <section className="hidden md:flex bg-primary text-primary-foreground p-14 flex-col justify-between h-full">
      <div className="flex gap-3 items-center">
        <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold text-xl shadow-sm">
          C
        </div>
        <p className="font-heading font-bold tracking-wide text-lg">CADNA MART</p>
      </div>
      <div>
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary-foreground/10 mb-6">
          <Icon icon="lucide:lock" className="text-3xl text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-heading font-bold leading-tight">
          Secure credentials for secure operations.
        </h1>
        <p className="mt-4 text-sm opacity-85 max-w-md leading-relaxed">
          Reset sessions, policies and passwords remain backend-authoritative. Your security is our top priority.
        </p>
      </div>
      <p className="text-xs opacity-70 tracking-wider uppercase">Proposed account recovery UI</p>
    </section>
  );
};

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  show,
  onToggleShow,
  id,
}) => {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-foreground">
      {label}
      <div className="relative mt-2">
        <Input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          className="h-12 w-full rounded-lg border border-input bg-background px-3 pr-11 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder={placeholder}
          required
        />
        <button
          type="button"
          onClick={onToggleShow}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Icon icon={show ? 'lucide:eye-off' : 'lucide:eye'} className="w-5 h-5" />
        </button>
      </div>
    </label>
  );
};

const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ strength, rules }) => {
  const getStrengthLabel = () => {
    if (strength === 0) return { text: 'Awaiting entry', color: 'text-muted-foreground' };
    if (strength <= 1) return { text: 'Weak', color: 'text-destructive' };
    if (strength <= 3) return { text: 'Medium', color: 'text-warning' };
    return { text: 'Strong', color: 'text-success' };
  };

  const getProgressBarColor = () => {
    if (strength === 0) return 'bg-muted';
    if (strength <= 1) return 'bg-destructive';
    if (strength <= 3) return 'bg-warning';
    return 'bg-success';
  };

  const labelInfo = getStrengthLabel();

  return (
    <div className="mt-5 rounded-lg border border-border p-4 bg-card/50">
      <div className="flex justify-between text-xs">
        <span className="font-semibold text-foreground">Password strength</span>
        <span className={`font-medium ${labelInfo.color}`}>{labelInfo.text}</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor()}`}
          style={{ width: `${(strength / 4) * 100}%` }}
        ></div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2">
          <Icon
            icon={rules.length ? 'lucide:check-circle-2' : 'lucide:circle'}
            className={`w-4 h-4 ${rules.length ? 'text-success' : 'text-muted-foreground'}`}
          />
          <span className={rules.length ? 'text-foreground font-medium' : 'text-muted-foreground'}>
            12+ characters
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Icon
            icon={rules.mixedCase ? 'lucide:check-circle-2' : 'lucide:circle'}
            className={`w-4 h-4 ${rules.mixedCase ? 'text-success' : 'text-muted-foreground'}`}
          />
          <span className={rules.mixedCase ? 'text-foreground font-medium' : 'text-muted-foreground'}>
            Mixed case
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Icon
            icon={rules.numberOrSymbol ? 'lucide:check-circle-2' : 'lucide:circle'}
            className={`w-4 h-4 ${rules.numberOrSymbol ? 'text-success' : 'text-muted-foreground'}`}
          />
          <span className={rules.numberOrSymbol ? 'text-foreground font-medium' : 'text-muted-foreground'}>
            Number or symbol
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Icon
            icon={rules.notCommon ? 'lucide:check-circle-2' : 'lucide:circle'}
            className={`w-4 h-4 ${rules.notCommon ? 'text-success' : 'text-muted-foreground'}`}
          />
          <span className={rules.notCommon ? 'text-foreground font-medium' : 'text-muted-foreground'}>
            Not previously used
          </span>
        </div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const ResetPassword: React.FC = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [rules, setRules] = useState({
    length: false,
    mixedCase: false,
    numberOrSymbol: false,
    notCommon: false,
  });

  // Calculate password strength and rules
  useEffect(() => {
    const hasLength = newPassword.length >= 12;
    const hasMixedCase = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
    const hasNumberOrSymbol = /[0-9]/.test(newPassword) || /[^A-Za-z0-9]/.test(newPassword);
    
    // Simple mock check for common passwords
    const commonPasswords = ['password', '12345678', 'qwerty', 'password123', 'admin123'];
    const isNotCommon = newPassword.length > 0 && !commonPasswords.includes(newPassword.toLowerCase());

    setRules({
      length: hasLength,
      mixedCase: hasMixedCase,
      numberOrSymbol: hasNumberOrSymbol,
      notCommon: isNotCommon,
    });

    let score = 0;
    if (hasLength) score++;
    if (hasMixedCase) score++;
    if (hasNumberOrSymbol) score++;
    if (isNotCommon) score++;

    setPasswordStrength(newPassword.length === 0 ? 0 : score);
  }, [newPassword]);

  const handleNewPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewPassword(e.target.value);
    if (errorMessage) setErrorMessage('');
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    if (errorMessage) setErrorMessage('');
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (newPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    if (passwordStrength < 3) {
      setErrorMessage('Please choose a stronger password that meets the criteria.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleResetForm = () => {
    setNewPassword('');
    setConfirmPassword('');
    setIsSuccess(false);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <main className="flex-1 grid md:grid-cols-2">
        {/* Left Brand Sidebar */}
        <BrandSidebar />

        {/* Right Form Section */}
        <section className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">
            {/* Mobile Header */}
            <div className="md:hidden flex gap-3 items-center mb-10">
              <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg shadow-sm">
                C
              </div>
              <p className="font-heading font-bold tracking-wide">CADNA MART</p>
            </div>

            {!isSuccess ? (
              <>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                  Create a new password
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Choose a secure password for your CADNA MART Logistics Portal account.
                </p>

                {errorMessage && (
                  <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2">
                    <Icon icon="lucide:alert-circle" className="w-5 h-5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <PasswordInput
                    id="new-password"
                    label="New password"
                    value={newPassword}
                    onChange={handleNewPasswordChange}
                    placeholder="Create a new password"
                    show={showNewPassword}
                    onToggleShow={toggleNewPasswordVisibility}
                  />

                  <PasswordInput
                    id="confirm-password"
                    label="Confirm password"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    placeholder="Repeat your password"
                    show={showConfirmPassword}
                    onToggleShow={toggleConfirmPasswordVisibility}
                  />

                  <PasswordStrengthMeter strength={passwordStrength} rules={rules} />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                        Updating Password...
                      </>
                    ) : (
                      'Reset Password'
                    )}
                  </button>
                </form>

                <div className="mt-6 space-y-4">
                  <a
                    href="#signin"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Redirecting to Sign In page...');
                    }}
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline transition-all"
                  >
                    <Icon icon="lucide:arrow-left" className="w-4 h-4" />
                    Back to Sign In
                  </a>
                  <p className="text-xs text-muted-foreground leading-relaxed text-center md:text-left">
                    Expired, invalid or previously used reset links require a new request; tokens are never displayed.
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-success/10 text-success mb-6">
                  <Icon icon="lucide:check-circle" className="w-10 h-10" />
                </div>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                  Password Reset Successful
                </h1>
                <p className="mt-3 text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                  Your password has been successfully updated. You can now use your new credentials to log in to your CADNA MART account.
                </p>

                <div className="mt-8 space-y-3">
                  <button
                    onClick={() => alert('Redirecting to Sign In page...')}
                    className="min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                  >
                    Go to Sign In
                  </button>
                  <button
                    onClick={handleResetForm}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
                  >
                    Reset again (Demo)
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ResetPassword;