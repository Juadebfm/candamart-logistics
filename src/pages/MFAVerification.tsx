import { Input } from '../components/ui';
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================
interface SecurityStateInfoProps {
  onSelectDemoState: (state: 'success' | 'invalid' | 'expired' | 'rate-limit') => void;
}

interface VerificationFormProps {
  code: string;
  recoveryCode: string;
  isRecoveryMode: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  successMessage: string | null;
  onCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRecoveryCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onToggleRecoveryMode: () => void;
  onBackToSignIn: () => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const SecurityStateInfo: React.FC<SecurityStateInfoProps> = ({ onSelectDemoState }) => {
  return (
    <div className="mt-8 rounded-xl border border-border bg-card p-5 text-left shadow-sm">
      <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
        <Icon icon="lucide:info" className="text-primary h-4 w-4" />
        <span>Illustrative security states</span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
        Invalid, expired, and rate-limited challenges return safe guidance without revealing account details. Keyboard entry and paste are supported.
      </p>
      
      {/* Interactive Demo Controller */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-[11px] font-medium text-muted-foreground mb-2">TEST DEMO SCENARIOS:</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelectDemoState('success')}
            className="text-left text-xs px-2 py-1.5 rounded bg-secondary hover:bg-primary/10 text-primary font-medium transition-colors flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Success (123456)
          </button>
          <button
            onClick={() => onSelectDemoState('invalid')}
            className="text-left text-xs px-2 py-1.5 rounded bg-secondary hover:bg-primary/10 text-primary font-medium transition-colors flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            Invalid Code
          </button>
          <button
            onClick={() => onSelectDemoState('expired')}
            className="text-left text-xs px-2 py-1.5 rounded bg-secondary hover:bg-primary/10 text-primary font-medium transition-colors flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Expired Code
          </button>
          <button
            onClick={() => onSelectDemoState('rate-limit')}
            className="text-left text-xs px-2 py-1.5 rounded bg-secondary hover:bg-primary/10 text-primary font-medium transition-colors flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            Rate Limited
          </button>
        </div>
      </div>
    </div>
  );
};

const VerificationForm: React.FC<VerificationFormProps> = ({
  code,
  recoveryCode,
  isRecoveryMode,
  isLoading,
  errorMessage,
  successMessage,
  onCodeChange,
  onRecoveryCodeChange,
  onSubmit,
  onToggleRecoveryMode,
  onBackToSignIn,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input on mount or mode toggle
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [isRecoveryMode]);

  // Handle paste events to clean up non-numeric characters for standard code
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (!isRecoveryMode) {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text');
      const cleanedData = pastedData.replace(/\D/g, '').slice(0, 6);
      const event = {
        target: { value: cleanedData }
      } as React.ChangeEvent<HTMLInputElement>;
      onCodeChange(event);
    }
  };

  return (
    <form onSubmit={onSubmit} className="w-full text-left">
      {/* Error Message Alert */}
      {errorMessage && (
        <div className="mb-5 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-start gap-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
          <Icon icon="lucide:alert-circle" className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Verification failed</p>
            <p className="text-xs opacity-90 mt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Success Message Alert */}
      {successMessage && (
        <div className="mb-5 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-sm flex items-start gap-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
          <Icon icon="lucide:check-circle" className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Success</p>
            <p className="text-xs opacity-90 mt-0.5">{successMessage}</p>
          </div>
        </div>
      )}

      {!isRecoveryMode ? (
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">
            Authentication code
            <Input
              ref={inputRef}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label="Six digit authenticator code"
              className="mt-2 h-14 w-full rounded-lg border border-input bg-background px-3 text-center font-mono text-xl tracking-[0.55em] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-muted-foreground/30"
              placeholder="000000"
              value={code}
              onChange={onCodeChange}
              onPaste={handlePaste}
              disabled={isLoading}
            />
          </label>
          <p className="text-xs text-muted-foreground text-center mt-1">
            Enter the 6-digit code generated by your authenticator app.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-foreground">
            Recovery code
            <Input
              ref={inputRef}
              type="text"
              autoComplete="off"
              aria-label="Eight character recovery code"
              className="mt-2 h-14 w-full rounded-lg border border-input bg-background px-4 text-center font-mono text-lg tracking-[0.2em] uppercase focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-muted-foreground/30"
              placeholder="XXXX-XXXX"
              value={recoveryCode}
              onChange={onRecoveryCodeChange}
              disabled={isLoading}
            />
          </label>
          <p className="text-xs text-muted-foreground text-center mt-1">
            Enter one of your 8-character emergency recovery codes.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading || (!isRecoveryMode && code.length < 6) || (isRecoveryMode && recoveryCode.length < 8)}
        className="mt-5 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
            Verifying...
          </>
        ) : (
          'Verify'
        )}
      </button>

      <div className="mt-5 flex flex-col items-center gap-3 text-center">
        <button
          type="button"
          onClick={onToggleRecoveryMode}
          className="text-sm font-semibold text-primary hover:underline focus:outline-none"
        >
          {isRecoveryMode ? 'Use an authenticator code' : 'Use a recovery code'}
        </button>

        <button
          type="button"
          onClick={onBackToSignIn}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:underline"
        >
          <Icon icon="lucide:arrow-left" className="w-4 h-4" />
          Back to Sign In
        </button>
      </div>
    </form>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================
const MFAVerification: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [isRecoveryMode, setIsRecoveryMode] = useState<boolean>(false);
  const [recoveryCode, setRecoveryCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Handle 6-digit code input (numeric only, max length 6)
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const numericVal = val.replace(/\D/g, '');
    if (numericVal.length <= 6) {
      setCode(numericVal);
      if (errorMessage) setErrorMessage(null);
    }
  };

  // Handle recovery code input (alphanumeric, auto-uppercase, formatted with dash)
  const handleRecoveryCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    
    // Format as XXXX-XXXX
    let formatted = val;
    if (val.length > 4) {
      formatted = `${val.slice(0, 4)}-${val.slice(4, 8)}`;
    }
    
    if (val.length <= 8) {
      setRecoveryCode(formatted);
      if (errorMessage) setErrorMessage(null);
    }
  };

  // Toggle between standard and recovery mode
  const toggleRecoveryMode = () => {
    setIsRecoveryMode((prev) => !prev);
    setCode('');
    setRecoveryCode('');
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  // Simulate verification submission
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    setTimeout(() => {
      setIsLoading(false);
      
      if (isRecoveryMode) {
        const cleanRecovery = recoveryCode.replace('-', '');
        if (cleanRecovery === 'RECOVERY8') {
          setSuccessMessage('Recovery code accepted. Access granted.');
        } else {
          setErrorMessage('The recovery code you entered is invalid or has already been used.');
        }
      } else {
        if (code === '123456') {
          setSuccessMessage('Verification successful. Redirecting to dashboard...');
        } else if (code === '000000') {
          setErrorMessage('This verification code has expired. Please request a new one.');
        } else if (code === '999999') {
          setErrorMessage('Too many failed attempts. Your account has been temporarily locked for security.');
        } else {
          setErrorMessage('The code you entered is incorrect. Please check your device and try again.');
        }
      }
    }, 1500);
  };

  // Pre-populate demo states for testing
  const handleSelectDemoState = (state: 'success' | 'invalid' | 'expired' | 'rate-limit') => {
    setErrorMessage(null);
    setSuccessMessage(null);
    
    if (state === 'success') {
      setIsRecoveryMode(false);
      setCode('123456');
    } else if (state === 'invalid') {
      setIsRecoveryMode(false);
      setCode('987654');
    } else if (state === 'expired') {
      setIsRecoveryMode(false);
      setCode('000000');
    } else if (state === 'rate-limit') {
      setIsRecoveryMode(false);
      setCode('999999');
    }
  };

  const handleBackToSignIn = () => {
    alert('Navigating back to the primary Sign In screen...');
  };

  const handleContactSupport = () => {
    alert('Redirecting to the support and help desk portal...');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md text-center">
          {/* Security Shield Icon */}
          <div className="mx-auto h-14 w-14 rounded-xl bg-secondary text-primary flex items-center justify-center shadow-sm">
            <Icon icon="lucide:shield" className="text-3xl" />
          </div>

          <p className="mt-7 text-sm font-semibold text-primary tracking-wider">SECURITY CHECK</p>
          <h1 className="mt-2 text-2xl font-heading font-bold text-foreground">Verify your identity</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isRecoveryMode 
              ? 'Enter your emergency recovery code to access your account.' 
              : 'Enter the six-digit code from your authenticator application to continue.'}
          </p>

          {/* Verification Form Container */}
          <div className="mt-8">
            <VerificationForm
              code={code}
              recoveryCode={recoveryCode}
              isRecoveryMode={isRecoveryMode}
              isLoading={isLoading}
              errorMessage={errorMessage}
              successMessage={successMessage}
              onCodeChange={handleCodeChange}
              onRecoveryCodeChange={handleRecoveryCodeChange}
              onSubmit={handleVerify}
              onToggleRecoveryMode={toggleRecoveryMode}
              onBackToSignIn={handleBackToSignIn}
            />
          </div>

          {/* Informational Security Card */}
          <SecurityStateInfo onSelectDemoState={handleSelectDemoState} />

          {/* Support Link */}
          <p className="mt-6 text-xs text-muted-foreground">
            Need assistance?{' '}
            <button 
              onClick={handleContactSupport} 
              className="text-primary font-semibold hover:underline focus:outline-none"
            >
              Contact support
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default MFAVerification;