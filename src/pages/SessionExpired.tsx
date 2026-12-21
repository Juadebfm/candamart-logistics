import { Modal } from '../components/ui';
import { Input, Textarea } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SecurityAlertCardProps {
  title: string;
  description: string;
}

// --- SUB-COMPONENTS ---

const SidebarHero: React.FC = () => {
  return (
    <section className="hidden md:flex md:w-5/12 bg-primary text-primary-foreground p-10 lg:p-14 flex-col justify-between relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-accent blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold text-xl shadow-sm">
            C
          </div>
          <div>
            <p className="font-heading font-bold tracking-wide">CADNA MART</p>
            <p className="text-xs opacity-80 uppercase tracking-wider">Logistics Portal</p>
          </div>
        </div>

        <div className="mt-24">
          <div className="h-14 w-14 rounded-xl bg-card text-primary flex items-center justify-center shadow-md mb-6">
            <Icon icon="lucide:shield" className="text-3xl" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-balance leading-tight">
            Secure operations, every session.
          </h1>
          <p className="mt-4 max-w-md text-sm lg:text-base leading-relaxed opacity-85">
            Session timeouts protect operational information on shared and unattended devices. Your security is our priority.
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-2">
        <div className="h-px bg-white/20 w-full my-4"></div>
        <p className="text-xs opacity-75">Internal operations access · Secure Gateway v4.2</p>
      </div>
    </section>
  );
};

const MobileHeader: React.FC = () => {
  return (
    <div className="md:hidden flex items-center gap-3 mb-10">
      <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold shadow-sm">
        C
      </div>
      <div>
        <p className="font-heading font-bold tracking-wide">CADNA MART</p>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">Logistics Portal</p>
      </div>
    </div>
  );
};

const SecurityAlertCard: React.FC<SecurityAlertCardProps> = ({ title, description }) => {
  return (
    <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <Icon icon="lucide:shield-alert" className="text-amber-500 text-xl" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
};

const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setEmail('');
        setMessage('');
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <Modal onClose={onClose} label="Support Request Sent">
      <div className="bg-card text-foreground rounded-2xl max-w-md w-full p-6 shadow-2xl border border-border relative animate-scale-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Close modal"
        >
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon icon="lucide:check-circle" className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-bold">Support Request Sent</h3>
            <p className="text-sm text-muted-foreground mt-2">We will get back to you as soon as possible.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-secondary text-primary flex items-center justify-center">
                <Icon icon="lucide:help-circle" className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading">Contact Support</h3>
                <p className="text-xs text-muted-foreground">Get help with your logistics account</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.name@cadnamart.com"
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  How can we help?
                </label>
                <Textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the issue you are experiencing..."
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-background text-sm resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  {isSending ? (
                    <>
                      <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Submit Ticket'
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---

const SessionExpired: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleSignInAgain = () => {
    setIsSubmitting(true);
    // Simulate re-authentication flow
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessToast(true);
      setTimeout(() => {
        setShowSuccessToast(false);
      }, 3000);
    }, 1500);
  };

  const handleContactSupport = () => {
    setShowSupportModal(true);
  };

  const handleNavigate = (destination: string) => {
    alert(`Navigating to ${destination} (Simulated)`);
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative font-sans">
      {/* Injecting CSS Variables and Animations */}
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

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .animate-scale-up {
          animation: scaleUp 0.2s ease-out forwards;
        }
      `}</style>

      {/* Success Toast Notification */}
      {showSuccessToast && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-scale-up">
          <Icon icon="lucide:check-circle" className="w-5 h-5" />
          <span className="text-sm font-semibold">Re-authentication successful! Redirecting...</span>
        </div>
      )}

      <div className="flex flex-1">
        {/* Left Side: Sidebar Hero */}
        <SidebarHero />

        {/* Right Side: Main Content Area */}
        <main className="flex-1 flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-md">
            {/* Mobile Header */}
            <MobileHeader />

            {/* Timeout Icon */}
            <div className="h-14 w-14 rounded-xl bg-secondary text-primary flex items-center justify-center shadow-sm">
              <Icon icon="lucide:clock-3" className="text-3xl" />
            </div>

            {/* Main Message */}
            <p className="mt-6 text-sm font-semibold text-primary tracking-wider uppercase">
              SECURITY TIMEOUT
            </p>
            <h1 className="mt-2 text-2xl md:text-3xl font-heading font-bold text-balance text-foreground">
              Your session has expired
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For your security, please sign in again to continue using the CADNA MART Logistics Portal.
            </p>

            {/* Security Alert Card */}
            <SecurityAlertCard 
              title="Your workspace is protected"
              description="Previously authenticated operational data is not available after session expiry. Reauthentication is simulated in this prototype."
            />

            {/* Action Button */}
            <button
              onClick={handleSignInAgain}
              disabled={isSubmitting}
              className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shadow-md hover:opacity-90 active:scale-[0.98] transition-all duration-150 disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:loader-2" className="w-5 h-5 animate-spin" />
                  <span>Authenticating...</span>
                </div>
              ) : (
                'Sign In Again'
              )}
            </button>

            {/* Support Link */}
            <p className="mt-5 text-center text-sm text-muted-foreground">
              Need help?{' '}
              <button 
                onClick={handleContactSupport}
                className="font-semibold text-primary hover:underline focus:outline-none cursor-pointer"
              >
                Contact support
              </button>
            </p>

            {/* Footer Links */}
            <div className="mt-8 flex gap-4 text-xs text-muted-foreground border-t border-border/50 pt-6">
              <span>© 2025 CADNA MART</span>
              <button 
                onClick={() => handleNavigate('Privacy Policy')}
                className="hover:text-foreground transition-colors focus:outline-none cursor-pointer"
              >
                Privacy
              </button>
              <button 
                onClick={() => handleNavigate('Terms of Service')}
                className="hover:text-foreground transition-colors focus:outline-none cursor-pointer"
              >
                Terms
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Support Modal */}
      <SupportModal 
        isOpen={showSupportModal} 
        onClose={() => setShowSupportModal(false)} 
      />
    </div>
  );
};

export default SessionExpired;