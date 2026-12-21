import { Modal } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface SecurityNoticeProps {
  message?: string;
}

interface PasswordResetSuccessProps {
  isRedirecting: boolean;
  onBackToSignIn: () => void;
  onContactSupport: () => void;
}

// --- SUB-COMPONENTS ---

/**
 * SecurityNotice Component
 * Displays security-related warnings or multi-factor authentication reminders.
 */
const SecurityNotice: React.FC<SecurityNoticeProps> = ({
  message = "For your protection, you will still need to sign in and complete any required multi-factor authentication."
}) => {
  return (
    <div className="mt-6 rounded-xl bg-secondary p-4 text-left border border-border/40 transition-all duration-300 hover:border-border/80">
      <div className="flex gap-3">
        <Icon 
          icon="lucide:shield" 
          className="text-primary text-xl shrink-0 mt-0.5 animate-pulse" 
        />
        <p className="text-sm text-secondary-foreground leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
};

/**
 * PasswordResetSuccess Component
 * The main container component that renders the success state layout, message, and action buttons.
 */
const PasswordResetSuccess: React.FC<PasswordResetSuccessProps> = ({
  isRedirecting,
  onBackToSignIn,
  onContactSupport
}) => {
  return (
    <div 
      className="w-full max-w-md text-center bg-card p-8 rounded-2xl border border-border/50 transition-all duration-300"
      style={{
        boxShadow: '0 10px 30px -8px rgba(15, 23, 42, 0.12)'
      }}
    >
      {/* Success Checkmark Icon */}
      <div className="mx-auto h-16 w-16 rounded-full bg-tertiary text-tertiary-foreground flex items-center justify-center shadow-md animate-bounce">
        <Icon icon="lucide:circle-check" className="text-4xl text-white" />
      </div>

      {/* Status Badge */}
      <p className="mt-7 text-xs font-bold tracking-widest text-emerald-600 uppercase">
        PASSWORD UPDATED
      </p>

      {/* Heading */}
      <h1 className="mt-2 text-2xl font-heading font-bold text-foreground tracking-tight">
        Password reset successful
      </h1>

      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Your password has been updated. Sign in using your new password to continue.
      </p>

      {/* Security Notice Callout */}
      <SecurityNotice />

      {/* Action Button */}
      <button
        onClick={onBackToSignIn}
        disabled={isRedirecting}
        className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none shadow-sm"
      >
        {isRedirecting ? (
          <span className="flex items-center gap-2">
            <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
            Redirecting to Sign In...
          </span>
        ) : (
          "Back to Sign In"
        )}
      </button>

      {/* Support Link */}
      <button
        onClick={onContactSupport}
        className="mt-5 text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-primary"
      >
        Need help? Contact support
      </button>
    </div>
  );
};

// --- MAIN COMPONENT ---

const PasswordResetSuccessful: React.FC = () => {
  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);
  const [showSupportModal, setShowSupportModal] = useState<boolean>(false);

  // Event handler for redirecting back to sign-in
  const handleBackToSignIn = () => {
    setIsRedirecting(true);
    // Simulate API/routing redirect delay
    setTimeout(() => {
      setIsRedirecting(false);
      alert("Simulated redirect: Navigating to the Sign-In page.");
    }, 1500);
  };

  // Event handler for contacting support
  const handleContactSupport = () => {
    setShowSupportModal(true);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative items-center justify-center p-6 overflow-hidden">
      {/* Injecting CSS Variables to match the exact design tokens */}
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
          --font-sans: Inter,sans-serif;
          --font-heading: Inter,sans-serif;
          --font-mono: JetBrains Mono, monospace;
        }

        /* Apply custom background and foreground colors */
        body {
          background-color: var(--background);
          color: var(--foreground);
          font-family: var(--font-sans);
        }

        .bg-background { background-color: var(--background); }
        .bg-card { background-color: var(--card); color: var(--card-foreground); }
        .bg-primary { background-color: var(--primary); color: var(--primary-foreground); }
        .bg-secondary { background-color: var(--secondary); color: var(--secondary-foreground); }
        .bg-tertiary { background-color: var(--tertiary); }
        .text-primary { color: var(--primary); }
        .text-secondary-foreground { color: var(--secondary-foreground); }
        .text-muted-foreground { color: var(--muted-foreground); }
        .border-border { border-color: var(--border); }
      `}</style>

      {/* Decorative Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute -bottom-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex items-center justify-center w-full">
        <PasswordResetSuccess
          isRedirecting={isRedirecting}
          onBackToSignIn={handleBackToSignIn}
          onContactSupport={handleContactSupport}
        />
      </main>

      {/* Interactive Support Modal */}
      {showSupportModal && (
        <Modal onClose={() => setShowSupportModal(false)} label="Contact Support">
          <div 
            className="bg-card border border-border rounded-2xl p-6 max-w-sm w-full shadow-2xl transform transition-all scale-100 animate-in zoom-in-95 duration-200"
            style={{ boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                <Icon icon="lucide:help-circle" className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground">Contact Support</h3>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Our dedicated support team is available 24/7 to assist you with any security or account access questions.
            </p>

            <div className="space-y-3">
              <button 
                onClick={() => { alert("Opening Live Chat..."); setShowSupportModal(false); }}
                className="w-full py-2.5 px-4 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Icon icon="lucide:message-square" className="w-4 h-4" />
                Start Live Chat
              </button>
              
              <button 
                onClick={() => { alert("Opening Email Client..."); setShowSupportModal(false); }}
                className="w-full py-2.5 px-4 bg-secondary text-secondary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Icon icon="lucide:mail" className="w-4 h-4" />
                Email Support
              </button>
              
              <button 
                onClick={() => setShowSupportModal(false)}
                className="w-full py-2 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PasswordResetSuccessful;