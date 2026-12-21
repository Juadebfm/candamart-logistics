import { Input, Select, Textarea } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface GuidanceCardProps {
  icon: string;
  title: string;
  description: string;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: string;
  onNavigate: (route: string) => void;
}

interface HeaderProps {
  onMenuClick: () => void;
  onNavigate: (route: string) => void;
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// --- HELPER SUB-COMPONENTS ---

const GuidanceCard: React.FC<GuidanceCardProps> = ({ icon, title, description }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md">
      <div className="flex gap-3">
        <Icon icon={icon} className="text-primary text-xl shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentRoute, onNavigate }) => {
  const navItems = [
    {
      category: 'OPERATIONS',
      items: [
        { id: 'overview', label: 'Overview', icon: 'lucide:layout-dashboard' },
        { id: 'orders', label: 'Orders & Shipments', icon: 'lucide:package' },
        { id: 'dispatch', label: 'Dispatch Management', icon: 'lucide:send' },
      ]
    },
    {
      category: 'INSIGHTS & SYSTEM',
      items: [
        { id: 'analytics', label: 'Reports & Analytics', icon: 'lucide:chart-bar' },
        { id: 'notifications', label: 'Notifications', icon: 'lucide:bell' },
      ]
    }
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col bg-card px-4 py-5">
      {/* Brand Logo */}
      <div className="flex items-center justify-between px-2 mb-8">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg shadow-md">
            C
          </div>
          <div>
            <p className="font-heading font-bold tracking-tight text-foreground">CADNA MART</p>
            <p className="text-xs text-muted-foreground">Logistics Portal</p>
          </div>
        </div>
        {/* Close button for mobile drawer */}
        <button 
          onClick={onClose} 
          className="lg:hidden p-1 rounded-lg hover:bg-secondary text-muted-foreground"
          aria-label="Close navigation"
        >
          <Icon icon="lucide:x" className="text-xl" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-5 text-sm flex-1">
        {navItems.map((group) => (
          <div key={group.category}>
            <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">
              {group.category}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = currentRoute === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                    className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
                      isActive 
                        ? 'bg-primary text-primary-foreground font-medium' 
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    <Icon icon={item.icon} className="text-lg" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Role-aware Disclaimer */}
      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">Role-aware navigation</p>
        <p className="mt-1 text-xs text-muted-foreground">Only permitted areas are shown in this prototype.</p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 shrink-0 border-r border-border bg-card flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />
          {/* Drawer Content */}
          <div className="relative w-72 max-w-xs h-full bg-card shadow-xl flex flex-col animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

const Header: React.FC<HeaderProps> = ({ onMenuClick, onNavigate }) => {
  return (
    <header className="min-h-20 px-5 md:px-8 border-b border-border bg-card flex items-center justify-between gap-4">
      <button 
        onClick={onMenuClick}
        className="lg:hidden h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors" 
        aria-label="Open navigation"
      >
        <Icon icon="lucide:menu" className="text-xl text-foreground" />
      </button>
      
      <div className="ml-auto flex items-center gap-3">
        <button 
          onClick={() => onNavigate('notifications')}
          className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-secondary transition-colors relative" 
          aria-label="Notifications"
        >
          <Icon icon="lucide:bell" className="text-xl text-foreground" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <div className="h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold shadow-sm">
          AO
        </div>
      </div>
    </header>
  );
};

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [urgency, setUrgency] = useState('normal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setSubject('');
        setMessage('');
        setUrgency('normal');
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Box */}
      <div className="relative bg-card w-full max-w-md rounded-2xl border border-border p-6 shadow-2xl animate-in zoom-in-95 duration-150">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-secondary text-muted-foreground transition-colors"
        >
          <Icon icon="lucide:x" className="text-xl" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <Icon icon="lucide:check-circle" className="text-3xl" />
            </div>
            <h3 className="text-lg font-bold text-foreground">Request Submitted</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Your access request has been sent to the administrator. You will receive an email update shortly.
            </p>
          </div>
        ) : (
          <div>
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Icon icon="lucide:shield" className="text-primary" />
              Contact Administrator
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              Request access permissions or report a system configuration issue.
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Subject</label>
                <Input 
                  type="text" 
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Requesting access to Dispatch Board"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Urgency</label>
                <Select 
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="low">Low - General Inquiry</option>
                  <option value="normal">Normal - Standard Access Request</option>
                  <option value="high">High - Blocked Operational Task</option>
                </Select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1">Message / Justification</label>
                <Textarea 
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please describe why you need access to this resource..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 min-h-10 rounded-lg border border-border text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 min-h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
                      Sending...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const AccessDenied: React.FC = () => {
  // State Variables
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState('access-denied');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Event Handlers
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleNavigation = (route: string) => {
    setCurrentRoute(route);
  };

  const handleContactAdmin = () => {
    setIsContactModalOpen(true);
  };

  // Inject CSS Variables for Tailwind v4 compatibility and custom styles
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
        --font-sans: Inter, sans-serif;
        --font-heading: Inter, sans-serif;
      }
      .brand-gradient { background-image: linear-gradient(135deg, var(--primary), var(--accent)); }
      .text-primary { color: var(--primary); }
      .text-secondary { color: var(--secondary-foreground); }
      .text-destructive { color: var(--destructive); }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative font-sans">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
          currentRoute={currentRoute}
          onNavigate={handleNavigation}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <Header 
            onMenuClick={toggleSidebar} 
            onNavigate={handleNavigation}
          />

          {/* Dynamic Route Content */}
          <main className="flex-1 p-5 md:p-8 flex items-center justify-center">
            {currentRoute === 'access-denied' ? (
              <section className="w-full max-w-2xl text-center animate-in fade-in duration-300">
                {/* Lock Icon */}
                <div className="mx-auto h-20 w-20 rounded-2xl bg-accent flex items-center justify-center shadow-sm">
                  <Icon icon="lucide:lock-keyhole" className="text-4xl text-destructive animate-bounce" />
                </div>

                {/* Error Code */}
                <p className="mt-7 text-sm font-semibold text-destructive tracking-wider">
                  403 · PERMISSION RESTRICTED
                </p>

                {/* Title */}
                <h1 className="mt-2 text-3xl font-heading font-bold text-foreground tracking-tight">
                  Access denied
                </h1>

                {/* Description */}
                <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                  You do not have the required permissions to access this page. Contact your administrator if you believe you should have access.
                </p>

                {/* Guidance Cards */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                  <GuidanceCard 
                    icon="lucide:shield"
                    title="Your authorized workspace remains available"
                    description="Navigation only exposes the operational areas assigned to your role. Backend authorization remains authoritative."
                  />
                  <GuidanceCard 
                    icon="lucide:info"
                    title="Restricted action state"
                    description="Use this compact guidance when a role cannot perform a sensitive operational action."
                  />
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
                  <button 
                    onClick={() => handleNavigation('overview')}
                    className="min-h-11 rounded-lg bg-primary text-primary-foreground px-5 flex items-center justify-center gap-2 text-sm font-semibold shadow-md hover:opacity-90 transition-opacity"
                  >
                    <Icon icon="lucide:layout-dashboard" className="text-lg" />
                    Back to Dashboard
                  </button>
                  <button 
                    onClick={handleContactAdmin}
                    className="min-h-11 rounded-lg border border-border px-5 text-sm font-semibold hover:bg-secondary transition-colors text-foreground"
                  >
                    Contact Administrator
                  </button>
                </div>

                {/* Disclaimer */}
                <p className="mt-6 text-xs text-muted-foreground">
                  Role visibility is simulated for prototype demonstration; it does not replace backend permission enforcement.
                </p>
              </section>
            ) : (
              /* Simulated Dashboard / Other Pages View */
              <div className="w-full max-w-4xl animate-in fade-in duration-300">
                <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon icon="lucide:layout-dashboard" className="text-2xl" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground capitalize">{currentRoute} View</h2>
                      <p className="text-sm text-muted-foreground">Simulated workspace environment</p>
                    </div>
                  </div>

                  <div className="p-8 border-2 border-dashed border-border rounded-xl text-center bg-secondary/30">
                    <Icon icon="lucide:info" className="text-4xl text-primary mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-foreground">Prototype Navigation Active</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto mt-1">
                      You have successfully navigated to the <strong className="text-foreground capitalize">{currentRoute}</strong> section. In a production environment, this would load live operational data.
                    </p>
                    <button 
                      onClick={() => handleNavigation('access-denied')}
                      className="mt-5 min-h-10 px-4 rounded-lg bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                    >
                      <Icon icon="lucide:lock-keyhole" />
                      Simulate 403 Error Page
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Contact Administrator Modal */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
};

export default AccessDenied;