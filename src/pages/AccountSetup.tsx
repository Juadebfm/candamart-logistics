import { Input, Badge } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================
interface FormErrors {
  firstName?: string;
  lastName?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
  phone?: string;
}

interface BrandSidebarProps {
  step: 'profile' | 'mfa' | 'success';
}

interface MFASetupStepProps {
  onBack: () => void;
  onVerify: () => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const BrandSidebar: React.FC<BrandSidebarProps> = ({ step }) => {
  return (
    <section className="hidden md:flex bg-primary text-primary-foreground p-14 flex-col justify-between h-full min-h-screen">
      <div className="flex gap-3 items-center">
        <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold text-xl shadow-sm">
          C
        </div>
        <div>
          <p className="font-heading font-bold tracking-wide">CADNA MART</p>
          <p className="text-xs opacity-80">Account onboarding</p>
        </div>
      </div>

      <div className="my-auto py-12">
        <div className="inline-flex p-3 bg-white/10 rounded-2xl mb-6 backdrop-blur-sm">
          <Icon 
            icon={
              step === 'profile' 
                ? "lucide:user-check" 
                : step === 'mfa' 
                ? "lucide:shield-check" 
                : "lucide:party-popper"
            } 
            className="text-4xl text-white" 
          />
        </div>
        
        {step === 'profile' && (
          <>
            <h1 className="text-3xl font-heading font-bold leading-tight">Your role is ready.</h1>
            <p className="mt-4 text-sm opacity-85 leading-relaxed max-w-md">
              Complete your profile and secure credentials to begin authorized logistics operations.
            </p>
          </>
        )}

        {step === 'mfa' && (
          <>
            <h1 className="text-3xl font-heading font-bold leading-tight">Secure your account.</h1>
            <p className="mt-4 text-sm opacity-85 leading-relaxed max-w-md">
              Multi-Factor Authentication (MFA) is mandatory for all Dispatch Officers to protect operational integrity.
            </p>
          </>
        )}

        {step === 'success' && (
          <>
            <h1 className="text-3xl font-heading font-bold leading-tight">All set, Officer!</h1>
            <p className="mt-4 text-sm opacity-85 leading-relaxed max-w-md">
              Your account is fully configured and secured. You are ready to access the dispatch dashboard.
            </p>
          </>
        )}
      </div>

      <div className="border-t border-white/10 pt-6">
        <p className="text-xs opacity-70">No role selection or elevation is available here.</p>
      </div>
    </section>
  );
};

const MobileHeader: React.FC = () => {
  return (
    <div className="md:hidden flex gap-3 items-center mb-8">
      <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
        C
      </div>
      <div>
        <p className="font-heading font-bold text-sm tracking-wide">CADNA MART</p>
        <p className="text-[10px] text-muted-foreground">Account onboarding</p>
      </div>
    </div>
  );
};

const PasswordPolicyCard: React.FC<{ passwordVal: string }> = ({ passwordVal }) => {
  const checks = {
    length: passwordVal.length >= 12,
    case: /[A-Z]/.test(passwordVal) && /[a-z]/.test(passwordVal),
    numberOrSymbol: /[\d!@#$%^&*(),.?":{}|<>]/.test(passwordVal),
    notCommon: passwordVal.length > 0 && !['password', '1234567890', 'qwerty'].includes(passwordVal.toLowerCase()),
  };

  return (
    <div className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
      <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
        <Icon icon="lucide:info" className="w-3.5 h-3.5 text-primary" />
        Password strength requirements
      </p>
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        <span className={`flex items-center gap-1.5 ${checks.length ? 'text-emerald-600 font-medium' : 'text-muted-foreground'}`}>
          <Icon icon={checks.length ? "lucide:check-circle-2" : "lucide:circle"} className="w-3.5 h-3.5" />
          12+ characters
        </span>
        <span className={`flex items-center gap-1.5 ${checks.case ? 'text-emerald-600 font-medium' : 'text-muted-foreground'}`}>
          <Icon icon={checks.case ? "lucide:check-circle-2" : "lucide:circle"} className="w-3.5 h-3.5" />
          Upper & lower case
        </span>
        <span className={`flex items-center gap-1.5 ${checks.numberOrSymbol ? 'text-emerald-600 font-medium' : 'text-muted-foreground'}`}>
          <Icon icon={checks.numberOrSymbol ? "lucide:check-circle-2" : "lucide:circle"} className="w-3.5 h-3.5" />
          Number or symbol
        </span>
        <span className={`flex items-center gap-1.5 ${checks.notCommon ? 'text-emerald-600 font-medium' : 'text-muted-foreground'}`}>
          <Icon icon={checks.notCommon ? "lucide:check-circle-2" : "lucide:circle"} className="w-3.5 h-3.5" />
          Not previously used
        </span>
      </div>
    </div>
  );
};

const MFASetupStep: React.FC<MFASetupStepProps> = ({ onBack, onVerify }) => {
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const newCode = [...code];
    newCode[index] = element.value;
    setCode(newCode);

    // Focus next input
    if (element.value !== '' && element.nextSibling) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);

      // Focus previous input
      if (e.currentTarget.previousSibling) {
        (e.currentTarget.previousSibling as HTMLInputElement).focus();
      }
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length < 6) {
      setError('Please enter the complete 6-digit verification code.');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate verification API call
    setTimeout(() => {
      setIsLoading(false);
      if (fullCode === '123456') {
        onVerify();
      } else {
        setError('Invalid verification code. For testing, use code: 123456');
      }
    }, 1500);
  };

  return (
    <div className="w-full max-w-md">
      <MobileHeader />
      
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <Icon icon="lucide:arrow-left" className="w-4 h-4" />
        Back to profile setup
      </button>

      <h1 className="text-2xl font-heading font-bold">Set up Multi-Factor Authentication</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        We've sent a 6-digit verification code to your registered work device. Enter the code below to secure your account.
      </p>

      <div className="mt-5 rounded-lg bg-secondary p-3 text-sm flex items-center gap-2">
        <Icon icon="lucide:smartphone" className="text-primary w-4 h-4" />
        <span className="text-muted-foreground">Device:</span> 
        <span className="font-semibold">Work iPhone (•••• 9012)</span>
      </div>

      <form onSubmit={handleVerifySubmit} className="mt-8">
        <div className="flex justify-between gap-2" id="otp-container">
          {code.map((data, index) => (
            <Input
              key={index}
              type="text"
              maxLength={1}
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-14 text-center text-xl font-bold border border-input rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-card"
            />
          ))}
        </div>

        {error && (
          <p className="mt-3 text-xs text-destructive flex items-center gap-1">
            <Icon icon="lucide:alert-circle" className="w-3.5 h-3.5" />
            {error}
          </p>
        )}

        <div className="mt-4 text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
          <p className="font-medium text-foreground mb-1">💡 Demo Tip:</p>
          <p>Enter <code className="font-mono bg-card px-1.5 py-0.5 rounded border border-border text-primary font-bold">123456</code> to successfully verify and complete onboarding.</p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isLoading ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              Verifying Code...
            </>
          ) : (
            <>
              <Icon icon="lucide:shield-check" className="w-4 h-4" />
              Verify & Complete Setup
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button 
          type="button" 
          onClick={() => alert('A new code has been sent to your device.')}
          className="text-xs text-primary font-semibold hover:underline"
        >
          Didn't receive a code? Resend Code
        </button>
      </div>
    </div>
  );
};

const SuccessStep: React.FC = () => {
  return (
    <div className="w-full max-w-md text-center">
      <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
        <Icon icon="lucide:check-circle" className="w-10 h-10" />
      </div>

      <h1 className="text-2xl font-heading font-bold">Account Setup Complete!</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Your profile is configured and your identity has been verified. You now have full access to the Cadna Mart logistics platform.
      </p>

      <div className="mt-6 p-4 rounded-xl border border-border bg-muted/30 text-left">
        <p className="text-xs font-semibold text-foreground mb-2">Onboarding Summary</p>
        <div className="space-y-2 text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>Assigned Role:</span>
            <span className="font-medium text-foreground">Dispatch Officer</span>
          </div>
          <div className="flex justify-between">
            <span>Region:</span>
            <span className="font-medium text-foreground">Lagos Operations</span>
          </div>
          <div className="flex justify-between">
            <span>MFA Status:</span>
            <span className="font-medium text-emerald-600 flex items-center gap-1">
              <Icon icon="lucide:shield" className="w-3 h-3" /> Active
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={() => alert('Redirecting to Dispatch Dashboard...')}
        className="mt-8 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
      >
        Go to Dispatch Dashboard
        <Icon icon="lucide:arrow-right" className="w-4 h-4" />
      </button>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================
const AccountSetup: React.FC = () => {
  // Form States
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  
  // UI & Validation States
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<'profile' | 'mfa' | 'success'>('profile');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const val = e.target.value;
    if (field === 'firstName') setFirstName(val);
    if (field === 'lastName') setLastName(val);
    if (field === 'phoneNumber') setPhoneNumber(val);
    if (field === 'password') setPassword(val);
    if (field === 'confirmPassword') setConfirmPassword(val);

    // Clear error dynamically
    if (formErrors[field as keyof FormErrors]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCheckboxChange = () => {
    setTermsAccepted(!termsAccepted);
    if (formErrors.terms) {
      setFormErrors(prev => ({ ...prev, terms: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    if (!firstName.trim()) errors.firstName = 'First name is required';
    if (!lastName.trim()) errors.lastName = 'Last name is required';
    
    // Password validation
    if (!password) {
      errors.password = 'Password is required';
    } else {
      if (password.length < 12) {
        errors.password = 'Password must be at least 12 characters';
      } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
        errors.password = 'Must contain both uppercase and lowercase letters';
      } else if (!/[\d!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.password = 'Must contain at least one number or symbol';
      }
    }

    if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!termsAccepted) {
      errors.terms = 'You must acknowledge the terms to proceed';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call to save profile details
    setTimeout(() => {
      setIsLoading(false);
      setStep('mfa'); // Proceed to MFA Setup step
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <main className="flex-1 grid md:grid-cols-2">
        
        {/* Left Brand Sidebar */}
        <BrandSidebar step={step} />

        {/* Right Form / Onboarding Content Area */}
        <section className="p-6 md:p-12 flex items-center justify-center bg-background">
          
          {step === 'profile' && (
            <div className="w-full max-w-md">
              <MobileHeader />
              
              <h1 className="text-2xl font-heading font-bold text-foreground">Set up your account</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Complete your profile and create a secure password to get started.
              </p>

              <div className="mt-5 rounded-lg bg-secondary p-3 text-sm flex items-center justify-between">
                <div>
                  <span className="text-muted-foreground">Assigned role:</span>{' '}
                  <span className="font-semibold text-secondary-foreground">Dispatch Officer</span>
                </div>
                <Badge className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                  Lagos Ops
                </Badge>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1.5">First name</label>
                    <Input
                      type="text"
                      value={firstName}
                      onChange={(e) => handleInputChange(e, 'firstName')}
                      className={`h-11 w-full rounded-lg border ${formErrors.firstName ? 'border-destructive focus:ring-destructive/20' : 'border-input focus:ring-primary/20'} px-3 font-normal text-sm focus:outline-none focus:ring-2`}
                      placeholder="Chinwe"
                    />
                    {formErrors.firstName && (
                      <p className="mt-1 text-xs text-destructive">{formErrors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1.5">Last name</label>
                    <Input
                      type="text"
                      value={lastName}
                      onChange={(e) => handleInputChange(e, 'lastName')}
                      className={`h-11 w-full rounded-lg border ${formErrors.lastName ? 'border-destructive focus:ring-destructive/20' : 'border-input focus:ring-primary/20'} px-3 font-normal text-sm focus:outline-none focus:ring-2`}
                      placeholder="Nwosu"
                    />
                    {formErrors.lastName && (
                      <p className="mt-1 text-xs text-destructive">{formErrors.lastName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1.5">Work email address</label>
                  <div className="relative">
                    <Input
                      readOnly
                      disabled
                      className="h-11 w-full rounded-lg border border-input bg-muted/50 px-3 font-normal text-sm text-muted-foreground cursor-not-allowed"
                      value="c•••••.nwosu@cadnamart.com"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground flex items-center gap-1">
                      <Icon icon="lucide:lock" className="w-3 h-3" /> Locked
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1.5">
                    Phone number <span className="font-normal text-muted-foreground">(if required)</span>
                  </label>
                  <Input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => handleInputChange(e, 'phoneNumber')}
                    className="h-11 w-full rounded-lg border border-input px-3 font-normal text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="+234"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1.5">New password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => handleInputChange(e, 'password')}
                      className={`h-11 w-full rounded-lg border ${formErrors.password ? 'border-destructive focus:ring-destructive/20' : 'border-input focus:ring-primary/20'} px-3 pr-10 font-normal text-sm focus:outline-none focus:ring-2`}
                      placeholder="Create a password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <Icon icon={showPassword ? "lucide:eye-off" : "lucide:eye"} className="w-4 h-4" />
                    </button>
                  </div>
                  {formErrors.password && (
                    <p className="mt-1 text-xs text-destructive">{formErrors.password}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-semibold text-foreground block mb-1.5">Confirm password</label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => handleInputChange(e, 'confirmPassword')}
                    className={`h-11 w-full rounded-lg border ${formErrors.confirmPassword ? 'border-destructive focus:ring-destructive/20' : 'border-input focus:ring-primary/20'} px-3 font-normal text-sm focus:outline-none focus:ring-2`}
                    placeholder="Repeat password"
                  />
                  {formErrors.confirmPassword && (
                    <p className="mt-1 text-xs text-destructive">{formErrors.confirmPassword}</p>
                  )}
                </div>

                {/* Password Policy Card */}
                <PasswordPolicyCard passwordVal={password} />

                {/* Terms Checkbox */}
                <div>
                  <label className="mt-4 flex gap-2.5 text-xs text-muted-foreground cursor-pointer select-none">
                    <Input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={handleCheckboxChange}
                      className="mt-0.5 h-4 w-4 rounded border-input text-primary focus:ring-primary"
                    />
                    <span>I acknowledge the applicable CADNA MART account terms and operational guidelines.</span>
                  </label>
                  {formErrors.terms && (
                    <p className="mt-1 text-xs text-destructive">{formErrors.terms}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-5 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                      Saving Profile...
                    </>
                  ) : (
                    <>
                      Continue to MFA Setup
                      <Icon icon="lucide:arrow-right" className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {step === 'mfa' && (
            <MFASetupStep 
              onBack={() => setStep('profile')} 
              onVerify={() => setStep('success')} 
            />
          )}

          {step === 'success' && (
            <SuccessStep />
          )}

        </section>
      </main>
    </div>
  );
};

export default AccountSetup;