import { Modal } from '../components/ui';
import { Input, Textarea } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================
interface InvitationData {
  personnelName: string;
  workEmail: string;
  assignedRole: string;
  team: string;
  expiry: string;
}

interface InvitationDetailsCardProps {
  data: InvitationData;
}

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface OnboardingLayoutProps {
  children: React.ReactNode;
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

const BrandSidebar: React.FC = () => {
  return (
    <section className="hidden md:flex w-5/12 bg-primary text-primary-foreground p-14 flex-col justify-between min-h-screen">
      <div>
        <div className="flex gap-3 items-center">
          <div className="h-11 w-11 rounded-xl bg-card text-primary flex items-center justify-center font-heading font-bold text-xl">
            C
          </div>
          <div>
            <p className="font-heading font-bold tracking-wide">CADNA MART</p>
            <p className="text-sm opacity-80">Logistics Portal</p>
          </div>
        </div>
        <div className="mt-28">
          <Icon icon="lucide:shield-check" className="text-5xl text-white mb-6" />
          <h1 className="text-3xl font-heading font-bold text-balance leading-tight">
            A secure start to your operations role.
          </h1>
          <p className="mt-4 text-sm leading-6 opacity-85">
            Your invitation links you to the existing CADNA MART authorization architecture.
          </p>
        </div>
      </div>
      <p className="text-xs opacity-75">Invitation details are illustrative in this prototype.</p>
    </section>
  );
};

const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        <BrandSidebar />
        <main className="flex-1 flex items-center justify-center p-6 bg-background">
          <div className="w-full max-w-md">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

const InvitationDetailsCard: React.FC<InvitationDetailsCardProps> = ({ data }) => {
  return (
    <div className="mt-7 rounded-xl border border-border bg-card divide-y divide-border overflow-hidden shadow-sm">
      <div className="p-4">
        <p className="text-xs text-muted-foreground font-medium tracking-wider">INVITED PERSONNEL</p>
        <p className="mt-1 font-semibold text-foreground">{data.personnelName}</p>
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground font-medium tracking-wider">WORK EMAIL</p>
        <p className="mt-1 font-semibold text-foreground">{data.workEmail}</p>
      </div>
      <div className="grid grid-cols-2 divide-x divide-border">
        <div className="p-4">
          <p className="text-xs text-muted-foreground font-medium tracking-wider">ASSIGNED ROLE</p>
          <p className="mt-1 font-semibold text-foreground">{data.assignedRole}</p>
        </div>
        <div className="p-4">
          <p className="text-xs text-muted-foreground font-medium tracking-wider">TEAM</p>
          <p className="mt-1 font-semibold text-foreground">{data.team}</p>
        </div>
      </div>
      <div className="p-4 bg-muted/50">
        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Icon icon="lucide:calendar" className="w-3.5 h-3.5 text-primary" />
          <span>
            <span className="font-semibold text-foreground">Invitation expiry:</span> {data.expiry} · illustrative
          </span>
        </p>
      </div>
    </div>
  );
};

const SecurityNotice: React.FC = () => {
  return (
    <div className="mt-5 rounded-lg bg-secondary p-3 flex gap-2.5 items-start border border-primary/10">
      <Icon icon="lucide:lock" className="text-primary w-5 h-5 shrink-0 mt-0.5" />
      <p className="text-xs text-secondary-foreground leading-relaxed">
        This invitation is intended only for the authorized recipient. Do not forward this link.
      </p>
    </div>
  );
};

const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setName('');
        setEmail('');
        setMessage('');
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <Modal onClose={onClose} label="Inquiry Submitted">
      <div className="bg-card w-full max-w-md rounded-xl border border-border p-6 shadow-xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close modal"
        >
          <Icon icon="lucide:x" className="w-5 h-5" />
        </button>

        {submitSuccess ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon icon="lucide:check-circle" className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Inquiry Submitted</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Thank you. Our support team will review your request and get back to you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-foreground">Contact Support</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Having issues with your invitation? Send us a message and we'll help you get sorted.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Your Name
              </label>
              <Input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Chinwe Nwosu"
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Work Email
              </label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="c.nwosu@cadnamart.com"
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                How can we help?
              </label>
              <Textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your issue (e.g., link expired, incorrect role assigned...)"
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-background text-foreground resize-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-colors text-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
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
        )}
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================
const AcceptInvitation: React.FC = () => {
  const [invitationStatus, setInvitationStatus] = useState<'pending' | 'accepted' | 'expired' | 'revoked' | 'error'>('pending');
  const [isLoading, setIsLoading] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);

  const [invitationData] = useState<InvitationData>({
    personnelName: 'Chinwe Nwosu',
    workEmail: 'c•••••.nwosu@cadnamart.com',
    assignedRole: 'Dispatch Officer',
    team: 'Lagos Operations',
    expiry: '21 Nov 2025, 18:00 WAT',
  });

  const handleAcceptInvitation = () => {
    setIsLoading(true);
    // Simulate API call to accept invitation and transition to onboarding setup
    setTimeout(() => {
      setIsLoading(false);
      setInvitationStatus('accepted');
    }, 1500);
  };

  const handleContactSupport = () => {
    setShowSupportModal(true);
  };

  // Helper to reset state for demo purposes
  const resetDemo = () => {
    setInvitationStatus('pending');
    setIsLoading(false);
  };

  return (
    <OnboardingLayout>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center gap-3 mb-10">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
          C
        </div>
        <p className="font-heading font-bold text-foreground">CADNA MART</p>
      </div>

      {/* Demo State Switcher (Discreetly placed for testing all states) */}
      <div className="mb-6 p-3 bg-muted rounded-lg border border-border">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
          Prototype State Switcher
        </p>
        <div className="flex flex-wrap gap-1.5">
          {(['pending', 'accepted', 'expired', 'revoked', 'error'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setInvitationStatus(status)}
              className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                invitationStatus === status
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground border border-border hover:bg-muted'
              }`}
            >
              {status.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* CONDITIONAL RENDERING BASED ON INVITATION STATUS */}
      {invitationStatus === 'pending' && (
        <div>
          <p className="text-sm font-semibold text-primary tracking-wide">INVITATION-ONLY ONBOARDING</p>
          <h1 className="mt-2 text-2xl font-heading font-bold text-foreground">You're invited to CADNA MART</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            You have been invited to join the CADNA MART Logistics Portal.
          </p>

          <InvitationDetailsCard data={invitationData} />
          <SecurityNotice />

          <button
            onClick={handleAcceptInvitation}
            disabled={isLoading}
            className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              'Accept Invitation'
            )}
          </button>

          <button
            onClick={handleContactSupport}
            className="mt-3 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground cursor-pointer"
          >
            Contact Support
          </button>

          <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
            Expired, revoked and already-used invitations show a dedicated safe error state without exposing invitation records.
          </p>
        </div>
      )}

      {invitationStatus === 'accepted' && (
        <div className="text-center py-8 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon icon="lucide:party-popper" className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Invitation Accepted!</h1>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm mx-auto">
            Welcome to the team, <span className="font-semibold text-foreground">{invitationData.personnelName}</span>. Your account is being provisioned.
          </p>

          <div className="mt-8 p-4 bg-muted rounded-xl border border-border text-left space-y-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon icon="lucide:check" className="text-emerald-600 w-4 h-4" />
              <span>Verifying authorization token... Done</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon icon="lucide:check" className="text-emerald-600 w-4 h-4" />
              <span>Linking role: <strong className="text-foreground">{invitationData.assignedRole}</strong>... Done</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon icon="lucide:loader-2" className="text-primary w-4 h-4 animate-spin" />
              <span>Setting up secure workspace...</span>
            </div>
          </div>

          <button
            onClick={resetDemo}
            className="mt-8 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground"
          >
            Back to Invitation Screen
          </button>
        </div>
      )}

      {(invitationStatus === 'expired' || invitationStatus === 'revoked' || invitationStatus === 'error') && (
        <div className="animate-fade-in">
          <div className="w-12 h-12 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-5">
            <Icon icon="lucide:alert-triangle" className="w-6 h-6" />
          </div>

          <h1 className="text-2xl font-heading font-bold text-foreground">
            {invitationStatus === 'expired' && 'Invitation Link Expired'}
            {invitationStatus === 'revoked' && 'Invitation Revoked'}
            {invitationStatus === 'error' && 'Invalid Invitation Link'}
          </h1>

          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            {invitationStatus === 'expired' && 'This invitation link has expired for security reasons. Invitation links are only valid for a limited time.'}
            {invitationStatus === 'revoked' && 'This invitation has been revoked by your administrator. Please request a new invitation link.'}
            {invitationStatus === 'error' && 'This invitation link is invalid, has already been used, or does not exist in our secure directory.'}
          </p>

          <div className="mt-6 p-4 bg-muted rounded-lg border border-border">
            <p className="text-xs text-muted-foreground leading-relaxed">
              For security and privacy compliance, details of expired or invalid invitations are not displayed.
            </p>
          </div>

          <button
            onClick={handleContactSupport}
            className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            <Icon icon="lucide:mail" className="w-4 h-4" />
            Contact Support
          </button>

          <button
            onClick={resetDemo}
            className="mt-3 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground"
          >
            Try Again
          </button>
        </div>
      )}

      {/* SUPPORT MODAL */}
      <SupportModal isOpen={showSupportModal} onClose={() => setShowSupportModal(false)} />
    </OnboardingLayout>
  );
};

export default AcceptInvitation;