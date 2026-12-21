import { Modal } from '../components/ui';
import { Input, Textarea } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface ExpiredLinkAlertProps {
  onRequestNewLink: () => void;
  onBackToSignIn: () => void;
  onContactSupport: () => void;
  isSubmitting: boolean;
}

interface LogisticsPortalLayoutProps {
  children: React.ReactNode;
}

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

// ============================================================================
// HELPER SUB-COMPONENTS
// ============================================================================

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgClass = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-rose-50 border-rose-200 text-rose-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  }[type];

  const iconName = {
    success: 'lucide:circle-check',
    error: 'lucide:circle-x',
    info: 'lucide:info',
  }[type];

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg animate-bounce-short ${bgClass}`}>
      <Icon icon={iconName} className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 text-current opacity-70 hover:opacity-100">
        <Icon icon="lucide:x" className="w-4 h-4" />
      </button>
    </div>
  );
};

const BrandSidebar: React.FC = () => (
  <section className="hidden md:flex md:w-5/12 bg-primary text-primary-foreground p-10 lg:p-14 flex-col justify-between relative overflow-hidden">
    {/* Decorative background pattern */}
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
    </div>

    <div className="relative z-10">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-xl bg-white text-primary flex items-center justify-center font-heading font-bold text-xl shadow-sm">
          C
        </div>
        <div>
          <p className="font-heading font-bold tracking-wide">CADNA MART</p>
          <p className="text-sm opacity-80">Logistics Portal</p>
        </div>
      </div>
      
      <div className="mt-24">
        <div className="h-14 w-14 rounded-xl bg-white/10 text-white flex items-center justify-center backdrop-blur-sm">
          <Icon icon="lucide:link-2-off" className="text-3xl" />
        </div>
        <h1 className="mt-6 text-3xl font-heading font-bold text-balance leading-tight">
          Secure recovery, clear next steps.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 opacity-85">
          Password recovery links are time-limited and can only be used once, helping keep operational access protected.
        </p>
      </div>
    </div>
    
    <p className="text-xs opacity-75 relative z-10">
      Internal operations access · Illustrative prototype
    </p>
  </section>
);

const MobileHeader: React.FC = () => (
  <div className="md:hidden flex items-center gap-3 mb-10">
    <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
      C
    </div>
    <div>
      <p className="font-heading font-bold">CADNA MART</p>
      <p className="text-xs text-muted-foreground">Logistics Portal</p>
    </div>
  </div>
);

const SecurityNoticeBox: React.FC = () => (
  <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-sm">
    <div className="flex gap-3">
      <Icon icon="lucide:shield-alert" className="text-amber-600 text-xl shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-foreground">Keep your account protected</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          This privacy-preserving message is used for expired, invalid and previously used links. No account or reset-token details are displayed.
        </p>
      </div>
    </div>
  </div>
);

const ExpiredLinkAlert: React.FC<ExpiredLinkAlertProps> = ({
  onRequestNewLink,
  onBackToSignIn,
  onContactSupport,
  isSubmitting,
}) => (
  <div className="w-full max-w-md">
    <MobileHeader />
    
    <div className="h-14 w-14 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
      <Icon icon="lucide:circle-alert" className="text-3xl" />
    </div>
    
    <p className="mt-6 text-sm font-semibold text-amber-600 tracking-wider uppercase">
      RECOVERY LINK UNAVAILABLE
    </p>
    
    <h1 className="mt-2 text-2xl font-heading font-bold text-balance text-foreground">
      This reset link is no longer valid
    </h1>
    
    <p className="mt-3 text-sm leading-6 text-muted-foreground">
      Your password reset link may have expired or already been used. Request a new reset link to continue.
    </p>
    
    <SecurityNoticeBox />

    <button
      onClick={onRequestNewLink}
      disabled={isSubmitting}
      className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shadow-md hover:bg-primary/90 transition-all cursor-pointer disabled:opacity-50 active:scale-[0.98]"
    >
      {isSubmitting ? (
        <Icon icon="lucide:loader-2" className="animate-spin w-5 h-5" />
      ) : (
        "Request New Reset Link"
      )}
    </button>
    
    <button
      onClick={onBackToSignIn}
      className="mt-3 min-h-11 w-full rounded-lg border border-border bg-white text-foreground flex items-center justify-center text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer active:scale-[0.98]"
    >
      Back to Sign In
    </button>
    
    <p className="mt-5 text-center text-sm text-muted-foreground">
      Need help?{" "}
      <button 
        onClick={onContactSupport} 
        className="font-semibold text-primary hover:underline cursor-pointer focus:outline-none"
      >
        Contact support
      </button>
    </p>
    
    <div className="mt-8 flex gap-4 text-xs text-muted-foreground">
      <span>© 2025 CADNA MART</span>
      <span className="hover:underline cursor-pointer">Privacy</span>
      <span className="hover:underline cursor-pointer">Terms</span>
    </div>
  </div>
);

const LogisticsPortalLayout: React.FC<LogisticsPortalLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        <BrandSidebar />
        <main className="flex-1 flex items-center justify-center p-6 md:p-10 bg-slate-50/50">
          {children}
        </main>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const ResetLinkNoLongerValid: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showRequestModal, setShowRequestModal] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [showSupportModal, setShowSupportModal] = useState<boolean>(false);
  const [supportMessage, setSupportMessage] = useState<string>('');

  // Handle Request New Link (Triggers Modal)
  const handleRequestNewLink = () => {
    setShowRequestModal(true);
  };

  // Handle Back to Sign In
  const handleBackToSignIn = () => {
    setToast({
      message: "Redirecting to the Sign In page...",
      type: "info"
    });
  };

  // Handle Contact Support
  const handleContactSupport = () => {
    setShowSupportModal(true);
  };

  // Handle Modal Submit (Simulates API call)
  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setToast({ message: "Please enter a valid email address.", type: "error" });
      return;
    }

    setIsSubmitting(true);
    setShowRequestModal(false);

    setTimeout(() => {
      setIsSubmitting(false);
      setToast({
        message: `A new reset link has been sent to ${email}`,
        type: "success"
      });
      setEmail('');
    }, 1500);
  };

  // Handle Support Submit
  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSupportModal(false);
      setSupportMessage('');
      setToast({
        message: "Support ticket submitted successfully. We'll get back to you shortly.",
        type: "success"
      });
    }, 1200);
  };

  return (
    <LogisticsPortalLayout>
      {/* Injecting CSS Variables for custom theme compatibility */}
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
        }
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-bounce-short {
          animation: bounce-short 2s infinite;
        }
      `}</style>

      <ExpiredLinkAlert
        onRequestNewLink={handleRequestNewLink}
        onBackToSignIn={handleBackToSignIn}
        onContactSupport={handleContactSupport}
        isSubmitting={isSubmitting}
      />

      {/* REQUEST NEW LINK MODAL */}
      {showRequestModal && (
        <Modal onClose={() => setShowRequestModal(false)} label="Request Reset Link">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-border animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-purple-50 text-primary flex items-center justify-center">
                  <Icon icon="lucide:mail" className="text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Request Reset Link</h3>
                  <p className="text-xs text-muted-foreground">Enter your registered email address</p>
                </div>
              </div>
              <button 
                onClick={() => setShowRequestModal(false)}
                className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="mt-6">
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground">
                    <Icon icon="lucide:mail" className="w-5 h-5" />
                  </span>
                  <Input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-border text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm cursor-pointer"
                >
                  Send Link
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* CONTACT SUPPORT MODAL */}
      {showSupportModal && (
        <Modal onClose={() => setShowSupportModal(false)} label="Contact Support">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-border animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Icon icon="lucide:help-circle" className="text-xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">Contact Support</h3>
                  <p className="text-xs text-muted-foreground">We typically respond within 15 minutes</p>
                </div>
              </div>
              <button 
                onClick={() => setShowSupportModal(false)}
                className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <Icon icon="lucide:x" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSupportSubmit} className="mt-6">
              <div className="space-y-2">
                <label htmlFor="support-msg" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Describe your issue
                </label>
                <Textarea
                  id="support-msg"
                  required
                  rows={4}
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  placeholder="I am having trouble resetting my password because..."
                  className="w-full p-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all resize-none"
                />
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowSupportModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-border text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
                  ) : (
                    "Submit Ticket"
                  )}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      {/* TOAST NOTIFICATIONS */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </LogisticsPortalLayout>
  );
};

export default ResetLinkNoLongerValid;