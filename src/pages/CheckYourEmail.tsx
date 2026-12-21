import { Modal } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface RequestDetailsCardProps {
  email: string;
}

interface CountdownButtonProps {
  seconds: number;
  onResend: () => void;
}

// --- HELPER SUB-COMPONENTS ---

const RequestDetailsCard: React.FC<RequestDetailsCardProps> = ({ email }) => {
  return (
    <div className="mt-6 rounded-xl border border-border bg-card p-5 text-left shadow-sm">
      <p className="text-xs font-semibold text-muted-foreground tracking-wider">REQUESTED FOR</p>
      <p className="mt-2 font-semibold text-foreground">{email}</p>
      <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        <li className="flex gap-2.5 items-start">
          <Icon icon="lucide:check" className="text-tertiary w-5 h-5 shrink-0 mt-0.5" />
          <span>Check your inbox and spam folder.</span>
        </li>
        <li className="flex gap-2.5 items-start">
          <Icon icon="lucide:check" className="text-tertiary w-5 h-5 shrink-0 mt-0.5" />
          <span>Use the newest reset email if you make another request.</span>
        </li>
        <li className="flex gap-2.5 items-start">
          <Icon icon="lucide:shield" className="text-primary w-5 h-5 shrink-0 mt-0.5" />
          <span>Never share reset links with anyone.</span>
        </li>
      </ul>
    </div>
  );
};

const CountdownButton: React.FC<CountdownButtonProps> = ({ seconds, onResend }) => {
  const formatTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isClickable = seconds === 0;

  return (
    <button
      onClick={isClickable ? onResend : undefined}
      disabled={!isClickable}
      className={`mt-5 min-h-11 w-full rounded-lg border text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
        isClickable
          ? 'border-primary text-primary hover:bg-primary/5 cursor-pointer active:scale-[0.98]'
          : 'border-border text-muted-foreground bg-muted/30 cursor-not-allowed'
      }`}
    >
      {isClickable ? (
        <>
          <Icon icon="lucide:rotate-ccw" className="w-4 h-4" />
          Resend reset email
        </>
      ) : (
        <>
          <Icon icon="lucide:clock" className="w-4 h-4 animate-pulse" />
          Resend available in {formatTime(seconds)}
        </>
      )}
    </button>
  );
};

// --- MAIN COMPONENT ---

const CheckYourEmail: React.FC = () => {
  const [countdownSeconds, setCountdownSeconds] = useState<number>(102);
  const [requestedEmail] = useState<string>('c•••••.nwosu@cadnamart.com');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [showSimulatedInbox, setShowSimulatedInbox] = useState<boolean>(false);
  const [isResending, setIsResending] = useState<boolean>(false);

  // Countdown Timer Effect
  useEffect(() => {
    if (countdownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCountdownSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdownSeconds]);

  // Auto-dismiss notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleResendEmail = () => {
    if (countdownSeconds > 0 || isResending) return;

    setIsResending(true);
    setNotification({ message: 'Requesting a new password reset link...', type: 'info' });

    // Simulate API call
    setTimeout(() => {
      setIsResending(false);
      setCountdownSeconds(120); // Reset to 2 minutes
      setNotification({ message: 'A new password reset link has been sent to your email!', type: 'success' });
    }, 1500);
  };

  const handleOpenSimulatedLink = () => {
    setShowSimulatedInbox(true);
  };

  const handleBackToSignIn = () => {
    setNotification({ message: 'Redirecting to Sign In screen...', type: 'info' });
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans antialiased">
      {/* Injecting CSS Variables & Custom Styles */}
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
        .text-primary { color: var(--primary); }
        .text-tertiary { color: var(--tertiary); }
        .bg-secondary { background-color: var(--secondary); }
        .bg-primary { background-color: var(--primary); }
        .text-primary-foreground { color: var(--primary-foreground); }
        .border-border { border-color: var(--border); }
        .bg-card { background-color: var(--card); }
        .text-muted-foreground { color: var(--muted-foreground); }
      `}</style>

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className={`p-4 rounded-xl shadow-lg border flex items-center gap-3 ${
            notification.type === 'success' 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
              : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}>
            <Icon 
              icon={notification.type === 'success' ? 'lucide:check-circle' : 'lucide:info'} 
              className="w-5 h-5 shrink-0" 
            />
            <p className="text-sm font-medium flex-1">{notification.message}</p>
            <button onClick={() => setNotification(null)} className="text-current opacity-70 hover:opacity-100">
              <Icon icon="lucide:x" className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Screen Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md text-center">
          {/* Mail Icon */}
          <div className="mx-auto h-16 w-16 rounded-xl bg-secondary text-primary flex items-center justify-center shadow-sm">
            <Icon icon="lucide:mail" className="text-3xl" />
          </div>

          {/* Header */}
          <h1 className="mt-7 text-2xl font-bold tracking-tight text-foreground">Check your email</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            If an eligible account exists for the email address you provided, password reset instructions will be sent.
          </p>

          {/* Details Card */}
          <RequestDetailsCard email={requestedEmail} />

          {/* Action Buttons */}
          <div className="space-y-3">
            <CountdownButton 
              seconds={countdownSeconds} 
              onResend={handleResendEmail} 
            />

            <button
              onClick={handleOpenSimulatedLink}
              className="min-h-11 w-full rounded-lg border border-border flex items-center justify-center text-sm font-semibold text-foreground hover:bg-muted/30 transition-colors cursor-pointer active:scale-[0.98]"
            >
              Open simulated reset email link
            </button>

            <button
              onClick={handleBackToSignIn}
              className="min-h-11 w-full rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer active:scale-[0.98]"
            >
              Back to Sign In
            </button>
          </div>

          {/* Footer Note */}
          <p className="mt-5 text-xs text-muted-foreground">
            A submitted request does not confirm message delivery. Contact support if you need help.
          </p>
        </div>
      </main>

      {/* Simulated Email Inbox Modal */}
      {showSimulatedInbox && (
        <Modal onClose={() => setShowSimulatedInbox(false)} label="Check Your Email">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-border animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon icon="lucide:mail-open" className="text-xl text-primary-foreground" />
                <span className="font-semibold text-sm">Simulated Email Client</span>
              </div>
              <button 
                onClick={() => setShowSimulatedInbox(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>

            {/* Email Content */}
            <div className="p-6 space-y-6">
              <div className="border-b border-border pb-4 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">From:</span>
                  <span className="font-medium text-foreground">security@cadnamart.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">To:</span>
                  <span className="font-medium text-foreground">{requestedEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subject:</span>
                  <span className="font-semibold text-foreground">Reset your Cadnamart password</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-foreground">Hello,</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We received a request to reset the password for your Cadnamart account. If you made this request, please click the button below to set a new password:
                </p>

                <div className="py-4 text-center">
                  <button
                    onClick={() => {
                      setShowSimulatedInbox(false);
                      setNotification({ message: 'Simulated Action: Redirecting to Password Reset page...', type: 'success' });
                    }}
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded-lg shadow-md hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Reset Password
                  </button>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  If you did not request a password reset, you can safely ignore this email. This link will expire in 24 hours.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-border flex justify-end">
              <button
                onClick={() => setShowSimulatedInbox(false)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CheckYourEmail;