import { Modal } from '../components/ui';
import { Badge, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

interface QrCodeDisplayProps {
  onToggleManualKey: () => void;
  showManualKey: boolean;
}

const QrCodeDisplay: React.FC<QrCodeDisplayProps> = ({ onToggleManualKey, showManualKey }) => {
  return (
    <div className="text-sm">
      <p>Scan this illustrative QR code.</p>
      <div className="mt-3 h-36 w-36 rounded-xl border-8 border-foreground bg-card grid grid-cols-5 gap-1 p-2">
        <span className="bg-foreground"></span><span></span><span className="bg-foreground"></span><span></span><span className="bg-foreground"></span>
        <span></span><span className="bg-foreground"></span><span></span><span className="bg-foreground"></span><span></span>
        <span className="bg-foreground"></span><span></span><span className="bg-primary"></span><span></span><span className="bg-foreground"></span>
        <span></span><span className="bg-foreground"></span><span></span><span className="bg-foreground"></span><span></span>
        <span className="bg-foreground"></span><span></span><span className="bg-foreground"></span><span></span><span className="bg-foreground"></span>
      </div>
      <button
        type="button"
        onClick={onToggleManualKey}
        className="mt-3 text-sm font-semibold text-primary hover:underline focus:outline-none"
      >
        {showManualKey ? "Hide manual setup key" : "Use manual setup key"}
      </button>
    </div>
  );
};

interface ManualKeyDetailsProps {
  secretKey: string;
}

const ManualKeyDetails: React.FC<ManualKeyDetailsProps> = ({ secretKey }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(secretKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-3 p-3 bg-secondary rounded-lg border border-border text-xs">
      <p className="font-semibold text-secondary-foreground">Manual Setup Key:</p>
      <div className="mt-1 flex items-center justify-between gap-2 bg-card p-2 rounded border border-border">
        <code className="font-mono text-sm text-foreground select-all">{secretKey}</code>
        <button
          type="button"
          onClick={handleCopy}
          className="text-primary hover:text-primary/80 flex items-center gap-1 font-semibold"
        >
          <Icon icon={copied ? "lucide:check" : "lucide:copy"} className="w-4 h-4" />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="mt-2 text-muted-foreground">
        Type this key into your authenticator app if you cannot scan the QR code. Account name: <strong className="text-foreground">CADNA MART</strong>.
      </p>
    </div>
  );
};

const BrandingSidebar: React.FC = () => {
  return (
    <section className="hidden md:flex w-5/12 bg-primary text-primary-foreground p-14 flex-col justify-between">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold">C</div>
        <p className="font-heading font-bold">CADNA MART</p>
      </div>
      <div>
        <Icon icon="lucide:shield" className="text-5xl text-primary-foreground" />
        <h1 className="mt-6 text-3xl font-heading font-bold">Protect operational access.</h1>
        <p className="mt-4 text-sm opacity-85">MFA is required for this assigned role. Setup details below are non-functional prototype content.</p>
      </div>
      <p className="text-xs opacity-70">Backend policy remains authoritative.</p>
    </section>
  );
};

interface MfaSetupLayoutProps {
  children: React.ReactNode;
}

const MfaSetupLayout: React.FC<MfaSetupLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        <BrandingSidebar />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <Modal onClose={onClose} label=" MFA Setup Guide">
      <div className="bg-card text-card-foreground rounded-xl max-w-md w-full p-6 shadow-theme border border-border relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-bold font-heading flex items-center gap-2">
          <Icon icon="lucide:help-circle" className="text-primary w-5 h-5" />
          MFA Setup Guide
        </h3>
        <div className="mt-4 space-y-3 text-sm text-muted-foreground">
          <p>To secure your account, follow these steps:</p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Download an authenticator app like <strong>Google Authenticator</strong>, <strong>Microsoft Authenticator</strong>, or <strong>1Password</strong>.</li>
            <li>Open the app and select "Add Account" or the "+" icon.</li>
            <li>Scan the QR code on the screen, or choose "Enter key manually" and paste the manual setup key.</li>
            <li>The app will generate a temporary 6-digit code. Enter this code in the verification field.</li>
          </ol>
          <p className="text-xs bg-secondary p-2 rounded text-secondary-foreground">
            Note: For prototype testing, you can enter any 6-digit code (except 000000) to simulate a successful setup.
          </p>
        </div>
        <button onClick={onClose} className="mt-6 w-full py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm">
          Got it, thanks!
        </button>
      </div>
    </Modal>
  );
};

interface SuccessStateProps {
  onReset: () => void;
}

const SuccessState: React.FC<SuccessStateProps> = ({ onReset }) => {
  return (
    <div className="text-center py-8">
      <div className="mx-auto h-16 w-16 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center mb-6">
        <Icon icon="lucide:check-circle" className="w-10 h-10 text-success" />
      </div>
      <h2 className="text-2xl font-bold font-heading text-foreground">MFA Enabled Successfully!</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Your CADNA MART Logistics Portal account is now protected with two-factor authentication.
      </p>
      <div className="mt-8 p-4 bg-secondary rounded-lg text-left text-xs space-y-2">
        <p className="font-semibold text-secondary-foreground">Backup Recovery Codes:</p>
        <p className="text-muted-foreground">Save these codes in a safe place. They can be used to access your account if you lose your authenticator device.</p>
        <div className="grid grid-cols-2 gap-2 font-mono text-sm text-foreground bg-card p-3 rounded border border-border mt-2">
          <span>ABCD-1234</span>
          <span>EFGH-5678</span>
          <span>IJKL-9012</span>
          <span>MNOP-3456</span>
        </div>
      </div>
      <button
        onClick={onReset}
        className="mt-8 w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
      >
        Continue to Dashboard
      </button>
    </div>
  );
};

const MFASetup: React.FC = () => {
  const [verificationCode, setVerificationCode] = useState<string>('');
  const [showManualKey, setShowManualKey] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);

  const manualSecretKey = "JBSWY3DPEHPK3PXP";

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 6) {
      setVerificationCode(val);
      setErrorMessage(null);
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length !== 6) {
      setErrorMessage("Please enter a valid 6-digit code.");
      return;
    }
    setIsSubmitting(true);
    setErrorMessage(null);

    setTimeout(() => {
      setIsSubmitting(false);
      if (verificationCode === "000000") {
        setErrorMessage("Invalid verification code. Please try again.");
      } else {
        setIsSuccess(true);
      }
    }, 1500);
  };

  const toggleManualKey = () => {
    setShowManualKey(!showManualKey);
  };

  const handleHelpClick = () => {
    setShowHelpModal(true);
  };

  const handleReset = () => {
    setVerificationCode('');
    setShowManualKey(false);
    setIsSuccess(false);
    setErrorMessage(null);
  };

  return (
    <MfaSetupLayout>
      {isSuccess ? (
        <SuccessState onReset={handleReset} />
      ) : (
        <form onSubmit={handleVerify}>
          <p className="text-sm font-semibold text-primary">STEP 2 OF 3</p>
          <h1 className="mt-2 text-2xl font-heading font-bold">Secure your account</h1>
          <p className="mt-2 text-sm text-muted-foreground">Add an extra layer of protection to your CADNA MART Logistics Portal account.</p>

          <div className="mt-7 space-y-4">
            <div className="flex gap-3">
              <Badge className="h-7 w-7 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">1</Badge>
              <p className="text-sm">Install or open an authenticator application.</p>
            </div>

            <div className="flex gap-3">
              <Badge className="h-7 w-7 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">2</Badge>
              <div className="flex-1">
                <QrCodeDisplay onToggleManualKey={toggleManualKey} showManualKey={showManualKey} />
                {showManualKey && <ManualKeyDetails secretKey={manualSecretKey} />}
              </div>
            </div>

            <div className="flex gap-3">
              <Badge className="h-7 w-7 shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">3</Badge>
              <div className="flex-1">
                <label className="text-sm font-semibold block">
                  Enter the six-digit verification code
                  <Input
                    type="text"
                    inputMode="numeric"
                    value={verificationCode}
                    onChange={handleCodeChange}
                    className="mt-2 h-12 w-full rounded-lg border border-input px-3 tracking-[0.5em] text-center font-mono focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="000000"
                    disabled={isSubmitting}
                  />
                </label>
                {errorMessage && (
                  <p className="mt-2 text-xs text-destructive font-semibold flex items-center gap-1">
                    <Icon icon="lucide:alert-circle" className="w-4 h-4" />
                    {errorMessage}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-lg bg-secondary p-3 text-xs text-secondary-foreground">
            Manual setup keys and QR codes are illustrative only and do not contain live authentication secrets.
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Icon icon="lucide:loader-2" className="animate-spin w-5 h-5" />
                Verifying...
              </>
            ) : (
              "Verify and Enable"
            )}
          </button>

          <button
            type="button"
            onClick={handleHelpClick}
            className="mt-4 w-full text-center text-sm text-primary font-semibold hover:underline focus:outline-none"
          >
            Need help setting up MFA?
          </button>
        </form>
      )}

      <HelpModal isOpen={showHelpModal} onClose={() => setShowHelpModal(false)} />
    </MfaSetupLayout>
  );
};

export default MFASetup;