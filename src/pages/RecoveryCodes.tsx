import { Input } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- Interfaces ---

interface CodesGridProps {
  codes: string[];
  copied: boolean;
  onCopy: () => void;
  onDownload: () => void;
}

interface VerifyCodeSectionProps {
  enteredCode: string;
  onCodeChange: (val: string) => void;
  onVerify: (e: React.FormEvent) => void;
  isVerifying: boolean;
  verificationResult: { success: boolean; message: string } | null;
  onResetVerification: () => void;
}

// --- Helper Sub-components ---

const RecoveryCodesContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col relative font-sans antialiased">
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-100 p-6 sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

const Header: React.FC = () => {
  return (
    <div className="text-center">
      <div className="mx-auto h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
        <Icon icon="lucide:key" className="text-2xl" />
      </div>
      <h1 className="mt-6 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
        Save your recovery codes
      </h1>
      <p className="mt-2 text-sm sm:text-base text-slate-500 max-w-md mx-auto">
        Keep these codes in a secure place. They can help you regain access if you lose your authenticator.
      </p>
    </div>
  );
};

const CodesGrid: React.FC<CodesGridProps> = ({ codes, copied, onCopy, onDownload }) => {
  return (
    <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50/50 p-5">
      <div className="grid grid-cols-2 gap-3 font-mono text-sm">
        {codes.map((code, index) => (
          <span
            key={index}
            className="rounded-lg bg-white border border-slate-100 px-3 py-2.5 text-center text-slate-700 font-semibold tracking-wider shadow-sm hover:border-indigo-200 transition-colors duration-150"
          >
            {code}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onCopy}
          className="min-h-11 flex-1 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 active:bg-slate-100 flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer"
        >
          <Icon icon={copied ? "lucide:check" : "lucide:copy"} className={`text-lg ${copied ? "text-emerald-600" : "text-slate-500"}`} />
          {copied ? "Copied!" : "Copy codes"}
        </button>
        <button
          onClick={onDownload}
          className="min-h-11 flex-1 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 active:bg-slate-100 flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer"
        >
          <Icon icon="lucide:download" className="text-lg text-slate-500" />
          Download codes
        </button>
      </div>
    </div>
  );
};

const WarningAlert: React.FC = () => {
  return (
    <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200/60 p-4 flex gap-3">
      <Icon icon="lucide:circle-alert" className="text-amber-600 text-xl shrink-0 mt-0.5" />
      <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
        These are synthetic, non-functional example codes. Real codes may be single-use according to backend policy; never store them in shared locations.
      </p>
    </div>
  );
};

const VerifyCodeSection: React.FC<VerifyCodeSectionProps> = ({
  enteredCode,
  onCodeChange,
  onVerify,
  isVerifying,
  verificationResult,
  onResetVerification,
}) => {
  return (
    <div className="mt-9 border-t border-slate-200 pt-6">
      <h2 className="text-lg font-semibold text-slate-900">Use a recovery code</h2>
      <p className="mt-1 text-sm text-slate-500">
        Recovery verification is available only where supported by policy.
      </p>

      <form onSubmit={onVerify} className="mt-4 space-y-4">
        <div>
          <label htmlFor="recovery-code-input" className="block text-sm font-semibold text-slate-700">
            Recovery code
          </label>
          <Input
            id="recovery-code-input"
            type="text"
            value={enteredCode}
            onChange={(e) => onCodeChange(e.target.value)}
            className="mt-2 h-11 w-full rounded-lg border border-slate-300 px-3 font-mono text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all duration-150"
            placeholder="e.g. ALPHA-71KQ"
            required
          />
        </div>

        {verificationResult && (
          <div
            className={`p-3.5 rounded-lg text-sm flex items-start gap-2.5 ${
              verificationResult.success
                ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                : "bg-rose-50 border border-rose-200 text-rose-800"
            }`}
          >
            <Icon
              icon={verificationResult.success ? "lucide:check-circle" : "lucide:x-circle"}
              className={`text-lg shrink-0 mt-0.5 ${
                verificationResult.success ? "text-emerald-600" : "text-rose-600"
              }`}
            />
            <div className="flex-1">
              <p className="font-medium">{verificationResult.message}</p>
              {verificationResult.success && (
                <button
                  type="button"
                  onClick={onResetVerification}
                  className="mt-1.5 text-xs font-semibold text-emerald-700 underline hover:text-emerald-900"
                >
                  Verify another code
                </button>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isVerifying || !enteredCode.trim()}
          className="min-h-11 w-full rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 active:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer"
        >
          {isVerifying ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin text-lg text-slate-500" />
              Verifying...
            </>
          ) : (
            "Verify recovery code"
          )}
        </button>
      </form>

      <button
        type="button"
        onClick={() => alert("Redirecting to MFA Verification...")}
        className="mt-4 block text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-150 text-center w-full sm:text-left cursor-pointer"
      >
        Back to authenticator verification
      </button>
    </div>
  );
};

// --- Main Component ---

const RecoveryCodes: React.FC = () => {
  const [codes] = useState<string[]>([
    'ALPHA-71KQ',
    'BRAVO-29XP',
    'CEDAR-84LM',
    'DELTA-56RV',
    'ECHO-93NT',
    'FALCON-18JZ'
  ]);
  const [isStored, setIsStored] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [enteredCode, setEnteredCode] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationResult, setVerificationResult] = useState<{ success: boolean; message: string } | null>(null);
  const [isContinuing, setIsContinuing] = useState<boolean>(false);

  // Inject custom CSS variables to match the original design tokens
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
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
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleCopyCodes = () => {
    navigator.clipboard.writeText(codes.join('\n'))
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy codes: ', err);
      });
  };

  const handleDownloadCodes = () => {
    const element = document.createElement("a");
    const file = new Blob([codes.join('\n')], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "recovery-codes.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsStored(e.target.checked);
  };

  const handleContinue = () => {
    if (!isStored) return;
    setIsContinuing(true);
    setTimeout(() => {
      setIsContinuing(false);
      alert("Navigating to Operations Overview...");
    }, 1200);
  };

  const handleCodeInputChange = (val: string) => {
    setEnteredCode(val);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enteredCode.trim()) return;

    setIsVerifying(true);
    setVerificationResult(null);

    setTimeout(() => {
      setIsVerifying(false);
      const isValid = codes.some(
        (code) => code.toLowerCase() === enteredCode.trim().toLowerCase()
      );

      if (isValid) {
        setVerificationResult({
          success: true,
          message: "Code verified successfully! Access granted.",
        });
      } else {
        setVerificationResult({
          success: false,
          message: "Invalid recovery code. Please check and try again.",
        });
      }
    }, 1200);
  };

  const handleResetVerification = () => {
    setEnteredCode('');
    setVerificationResult(null);
  };

  return (
    <RecoveryCodesContainer>
      <Header />

      <CodesGrid
        codes={codes}
        copied={copied}
        onCopy={handleCopyCodes}
        onDownload={handleDownloadCodes}
      />

      <WarningAlert />

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer select-none">
          <Input
            type="checkbox"
            checked={isStored}
            onChange={handleCheckboxChange}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          />
          <span>I have stored these codes securely.</span>
        </label>
      </div>

      <button
        onClick={handleContinue}
        disabled={!isStored || isContinuing}
        className="mt-5 min-h-11 w-full rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all duration-150 shadow-sm shadow-indigo-100 cursor-pointer"
      >
        {isContinuing ? (
          <>
            <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
            Processing...
          </>
        ) : (
          "Continue"
        )}
      </button>

      <VerifyCodeSection
        enteredCode={enteredCode}
        onCodeChange={handleCodeInputChange}
        onVerify={handleVerifyCode}
        isVerifying={isVerifying}
        verificationResult={verificationResult}
        onResetVerification={handleResetVerification}
      />
    </RecoveryCodesContainer>
  );
};

export default RecoveryCodes;