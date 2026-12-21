import { Modal, NotificationRegion } from '../components/ui';
import { Badge, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onSignOut: () => void;
}

interface HeaderProps {
  onMenuToggle: () => void;
}

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface PersonalInfoCardProps {
  fullName: string;
  phoneNumber: string;
  isEditing: boolean;
  onEditToggle: () => void;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  onInputChange: (field: 'fullName' | 'phoneNumber', value: string) => void;
  isLoading: boolean;
}

interface AccountSecurityCardProps {
  onPasswordClick: () => void;
}

interface ActiveSessionsCardProps {
  onManageClick: () => void;
}

interface NotificationPreferencesCardProps {
  emailAlerts: boolean;
  setEmailAlerts: (val: boolean) => void;
  smsAlerts: boolean;
  setSmsAlerts: (val: boolean) => void;
  pushNotifications: boolean;
  setPushNotifications: (val: boolean) => void;
  onSave: () => void;
  isLoading: boolean;
}

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ManageSessionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeTab, onTabChange, onSignOut }) => {
  const navItems = [
    { id: 'personal-info', label: 'Personal Information', icon: 'lucide:user' },
    { id: 'security', label: 'Account Security', icon: 'lucide:shield' },
    { id: 'sessions', label: 'Active Sessions', icon: 'lucide:monitor' },
    { id: 'notifications', label: 'Notification Preferences', icon: 'lucide:bell' },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 shrink-0 border-r border-border bg-card px-4 py-5 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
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
          <button 
            onClick={onClose}
            className="lg:hidden h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted"
          >
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-6 text-sm flex-1">
          <div>
            <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Operations</p>
            <div className="space-y-1">
              <button className="w-full min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors text-left">
                <Icon icon="lucide:layout-dashboard" className="text-lg" />
                Overview
              </button>
              <button className="w-full min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors text-left">
                <Icon icon="lucide:package" className="text-lg" />
                Orders &amp; Shipments
              </button>
              <button className="w-full min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors text-left">
                <Icon icon="lucide:calendar" className="text-lg" />
                Delivery Planning
              </button>
              <button className="w-full min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors text-left">
                <Icon icon="lucide:send" className="text-lg" />
                Dispatch Management
              </button>
            </div>
          </div>

          <div>
            <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Account Settings</p>
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    onClose();
                  }}
                  className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left font-medium ${
                    activeTab === item.id 
                      ? 'bg-secondary text-secondary-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* User Profile Summary */}
        <div className="mt-auto rounded-xl bg-secondary p-4 flex flex-col gap-3">
          <div>
            <p className="text-xs font-semibold text-secondary-foreground">Signed in as</p>
            <p className="mt-1 text-sm font-semibold text-foreground">Ada Okafor</p>
            <p className="text-xs text-muted-foreground">Logistics Manager</p>
          </div>
          <button 
            onClick={onSignOut}
            className="w-full min-h-9 rounded-lg border border-border bg-card hover:bg-muted text-xs font-semibold flex items-center justify-center gap-2 text-destructive transition-colors"
          >
            <Icon icon="lucide:log-out" className="text-sm" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
};

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  return (
    <header className="min-h-20 px-5 md:px-8 border-b border-border bg-card flex items-center gap-4 sticky top-0 z-30">
      <button 
        onClick={onMenuToggle}
        className="lg:hidden h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors" 
        aria-label="Open navigation"
      >
        <Icon icon="lucide:menu" className="text-xl" />
      </button>
      <div>
        <p className="text-xs text-muted-foreground">Dashboard / My Account</p>
        <p className="text-sm font-semibold text-foreground">Account settings</p>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button 
          className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors relative" 
          aria-label="Notifications"
        >
          <Icon icon="lucide:bell" className="text-xl" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full" />
        </button>
        <div className="h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold shadow-sm">
          AO
        </div>
      </div>
    </header>
  );
};

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'personal-info', label: 'Personal Information' },
    { id: 'security', label: 'Account Security' },
    { id: 'sessions', label: 'Active Sessions' },
    { id: 'notifications', label: 'Notification Preferences' },
  ];

  return (
    <div className="mt-7 border-b border-border overflow-x-auto scrollbar-none">
      <div className="flex min-w-max gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`min-h-11 px-4 text-sm font-semibold transition-all border-b-2 -mb-[2px] ${
              activeTab === tab.id
                ? 'border-primary text-primary bg-secondary/50 rounded-t-lg'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

const PersonalInfoCard: React.FC<PersonalInfoCardProps> = ({
  fullName,
  phoneNumber,
  isEditing,
  onEditToggle,
  onSave,
  onCancel,
  onInputChange,
  isLoading,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-xl shadow-inner">
            AO
          </div>
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">{fullName}</h2>
            <p className="text-sm text-muted-foreground">Logistics Manager · Lagos Operations</p>
            <Badge className="mt-2 inline-flex rounded-full bg-tertiary/10 px-3 py-1 text-xs font-semibold text-tertiary">
              Active account
            </Badge>
          </div>
        </div>
        {!isEditing && (
          <button 
            onClick={onEditToggle}
            className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2"
          >
            <Icon icon="lucide:edit-3" className="text-base" />
            Edit profile
          </button>
        )}
      </div>

      <form onSubmit={onSave} className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="text-sm font-semibold text-foreground block">
            Full name
            <Input 
              type="text"
              value={fullName} 
              disabled={!isEditing}
              onChange={(e) => onInputChange('fullName', e.target.value)}
              className={`mt-2 h-11 w-full rounded-lg border px-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                isEditing 
                  ? 'border-primary bg-background text-foreground' 
                  : 'border-input bg-muted/50 text-muted-foreground cursor-not-allowed'
              }`} 
            />
          </label>

          <label className="text-sm font-semibold text-foreground block">
            Phone number
            <Input 
              type="text"
              value={phoneNumber} 
              disabled={!isEditing}
              onChange={(e) => onInputChange('phoneNumber', e.target.value)}
              className={`mt-2 h-11 w-full rounded-lg border px-3 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                isEditing 
                  ? 'border-primary bg-background text-foreground' 
                  : 'border-input bg-muted/50 text-muted-foreground cursor-not-allowed'
              }`} 
            />
          </label>

          <div>
            <p className="text-sm font-semibold text-foreground">Work email</p>
            <div className="mt-2 h-11 rounded-lg bg-muted px-3 flex items-center text-sm text-muted-foreground border border-transparent">
              ada.okafor@cadnamart.com 
              <span className="ml-auto text-xs font-semibold bg-card px-2 py-0.5 rounded border border-border">Read-only</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Assigned role</p>
            <div className="mt-2 h-11 rounded-lg bg-muted px-3 flex items-center text-sm text-muted-foreground border border-transparent">
              Logistics Manager 
              <span className="ml-auto text-xs font-semibold bg-card px-2 py-0.5 rounded border border-border">Read-only</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Operational department</p>
            <div className="mt-2 h-11 rounded-lg bg-muted px-3 flex items-center text-sm text-muted-foreground border border-transparent">
              Lagos Operations
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Account status</p>
            <div className="mt-2 h-11 rounded-lg bg-muted px-3 flex items-center text-sm text-muted-foreground border border-transparent">
              Active · Role managed by administrator
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex flex-wrap gap-3">
            <button 
              type="submit"
              disabled={isLoading}
              className="min-h-11 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-semibold shadow-md hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
                  Saving...
                </>
              ) : (
                'Save changes'
              )}
            </button>
            <button 
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="min-h-11 rounded-lg border border-border px-5 text-sm font-semibold hover:bg-muted transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

const AccountSecurityCard: React.FC<AccountSecurityCardProps> = ({ onPasswordClick }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Account security</h2>
          <p className="mt-1 text-sm text-muted-foreground">Sensitive actions shown as proposed prototype capabilities.</p>
        </div>
        <button 
          onClick={onPasswordClick}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2"
        >
          <Icon icon="lucide:key-round" className="text-base" />
          Change password
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg bg-secondary p-4 border border-primary/10">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:lock" className="text-primary text-lg" />
            <p className="text-sm font-semibold text-secondary-foreground">Password management</p>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Last updated 12 Sep 2025 · Illustrative account data</p>
        </div>

        <div className="rounded-lg bg-secondary p-4 border border-primary/10">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:shield-check" className="text-primary text-lg" />
            <p className="text-sm font-semibold text-secondary-foreground">Authenticator app enabled</p>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Mandatory for this role. Recovery codes are policy-managed.</p>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-border p-4">
        <p className="text-sm font-semibold text-foreground">Recent security activity</p>
        <div className="mt-3 space-y-3 text-sm">
          <div className="flex gap-3 items-start">
            <Icon icon="lucide:check-circle-2" className="text-tertiary text-lg shrink-0 mt-0.5" />
            <p className="text-foreground">
              Successful sign-in <span className="text-muted-foreground">· Chrome on Windows · 18 Nov, 08:42 WAT</span>
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <Icon icon="lucide:key" className="text-primary text-lg shrink-0 mt-0.5" />
            <p className="text-foreground">
              MFA enabled <span className="text-muted-foreground">· 04 Nov, 16:18 WAT</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActiveSessionsCard: React.FC<ActiveSessionsCardProps> = ({ onManageClick }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Active sessions</h2>
      <p className="mt-1 text-sm text-muted-foreground">Illustrative session management.</p>
      
      <div className="mt-4 rounded-lg bg-muted p-4 border border-border">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:monitor" className="text-primary text-lg" />
          <p className="text-sm font-semibold text-foreground">Windows · Chrome</p>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Lagos, Nigeria · Active now</p>
        <Badge className="mt-3 inline-flex rounded-full bg-tertiary/10 px-2.5 py-0.5 text-xs font-semibold text-tertiary">
          Current session
        </Badge>
      </div>

      <button 
        onClick={onManageClick}
        className="mt-4 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2"
      >
        <Icon icon="lucide:settings-2" className="text-base" />
        Manage sessions
      </button>
    </div>
  );
};

const NotificationPreferencesCard: React.FC<NotificationPreferencesCardProps> = ({
  emailAlerts,
  setEmailAlerts,
  smsAlerts,
  setSmsAlerts,
  pushNotifications,
  setPushNotifications,
  onSave,
  isLoading,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Notification preferences</h2>
      <p className="mt-2 text-sm text-muted-foreground">Shipment, dispatch and fleet alerts are available in-app and by email where enabled.</p>
      
      <div className="mt-5 space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <div>
            <p className="text-sm font-semibold text-foreground">Email Alerts</p>
            <p className="text-xs text-muted-foreground">Receive daily summaries and critical updates</p>
          </div>
          <button 
            onClick={() => setEmailAlerts(!emailAlerts)}
            className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
              emailAlerts ? 'bg-primary' : 'bg-muted border border-border'
            }`}
          >
            <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
              emailAlerts ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        </div>

        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <div>
            <p className="text-sm font-semibold text-foreground">SMS Alerts</p>
            <p className="text-xs text-muted-foreground">Get instant dispatch notifications on your phone</p>
          </div>
          <button 
            onClick={() => setSmsAlerts(!smsAlerts)}
            className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
              smsAlerts ? 'bg-primary' : 'bg-muted border border-border'
            }`}
          >
            <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
              smsAlerts ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        </div>

        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-semibold text-foreground">In-App Push Notifications</p>
            <p className="text-xs text-muted-foreground">Real-time alerts while using the portal</p>
          </div>
          <button 
            onClick={() => setPushNotifications(!pushNotifications)}
            className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
              pushNotifications ? 'bg-primary' : 'bg-muted border border-border'
            }`}
          >
            <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${
              pushNotifications ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        </div>
      </div>

      <button 
        onClick={onSave}
        disabled={isLoading}
        className="mt-5 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {isLoading ? (
          <>
            <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
            Saving Preferences...
          </>
        ) : (
          'Save Preferences'
        )}
      </button>
    </div>
  );
};

const PolicyAlert: React.FC = () => {
  return (
    <div className="rounded-xl bg-secondary p-5 border border-primary/10">
      <div className="flex gap-3">
        <Icon icon="lucide:info" className="text-primary text-xl shrink-0 mt-0.5" />
        <p className="text-sm text-secondary-foreground leading-relaxed">
          Email, role and mandatory security alerts are managed by approved CADNA policy. Contact your system administrator to request changes to read-only fields.
        </p>
      </div>
    </div>
  );
};

const PrototypeStatesCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Prototype states</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Security tabs, password-change validation, authenticator management and session-revocation confirmation are represented as interactive UI states pending backend validation.
          </p>
        </div>
        <Icon icon="lucide:shield-alert" className="text-2xl text-primary shrink-0" />
      </div>
    </div>
  );
};

// ==========================================
// MODALS
// ==========================================

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }, 1500);
    }, 1200);
  };

  return (
    <Modal onClose={onClose} label="Change Password">
      <div className="bg-card border border-border rounded-xl w-full max-w-md p-6 shadow-xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          <Icon icon="lucide:x" className="text-xl" />
        </button>

        <h3 className="text-lg font-heading font-bold text-foreground mb-2">Change Password</h3>
        <p className="text-sm text-muted-foreground mb-5">Ensure your account is using a long, random password to stay secure.</p>

        {success ? (
          <div className="bg-tertiary/10 text-tertiary p-4 rounded-lg flex items-center gap-3 mb-4">
            <Icon icon="lucide:check-circle" className="text-xl" />
            <p className="text-sm font-semibold">Password updated successfully!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-foreground block mb-1">Current Password</label>
              <Input 
                type="password" 
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="h-11 w-full rounded-lg border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground block mb-1">New Password</label>
              <Input 
                type="password" 
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-11 w-full rounded-lg border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-foreground block mb-1">Confirm New Password</label>
              <Input 
                type="password" 
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-11 w-full rounded-lg border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="flex gap-3 mt-6">
              <button 
                type="submit"
                disabled={isLoading}
                className="flex-1 min-h-11 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
                    Updating...
                  </>
                ) : (
                  'Update Password'
                )}
              </button>
              <button 
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1 min-h-11 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};

const ManageSessionsModal: React.FC<ManageSessionsModalProps> = ({ isOpen, onClose }) => {
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Windows · Chrome', location: 'Lagos, Nigeria', active: true, current: true },
    { id: 2, device: 'macOS · Safari', location: 'Abuja, Nigeria', active: true, current: false },
    { id: 3, device: 'iPhone 14 · CADNA App', location: 'Lagos, Nigeria', active: true, current: false },
  ]);
  const [revokingId, setRevokingId] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleRevoke = (id: number) => {
    setRevokingId(id);
    setTimeout(() => {
      setSessions(sessions.filter(s => s.id !== id));
      setRevokingId(null);
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Active Sessions">
      <div className="bg-card border border-border rounded-xl w-full max-w-lg p-6 shadow-xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          <Icon icon="lucide:x" className="text-xl" />
        </button>

        <h3 className="text-lg font-heading font-bold text-foreground mb-2">Active Sessions</h3>
        <p className="text-sm text-muted-foreground mb-5">These devices are currently logged into your account. Revoke any unfamiliar sessions.</p>

        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {sessions.map((session) => (
            <div key={session.id} className="p-4 rounded-lg border border-border bg-muted/50 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Icon 
                  icon={session.device.includes('iPhone') ? 'lucide:smartphone' : 'lucide:monitor'} 
                  className="text-primary text-xl mt-0.5" 
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{session.device}</p>
                  <p className="text-xs text-muted-foreground">{session.location}</p>
                  {session.current && (
                    <span className="mt-1.5 inline-flex rounded-full bg-tertiary/10 px-2 py-0.5 text-[10px] font-semibold text-tertiary">
                      Current Session
                    </span>
                  )}
                </div>
              </div>

              {!session.current && (
                <button
                  onClick={() => handleRevoke(session.id)}
                  disabled={revokingId === session.id}
                  className="min-h-9 px-3 rounded-lg border border-destructive/20 hover:bg-destructive/10 text-destructive text-xs font-semibold transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  {revokingId === session.id ? (
                    <>
                      <Icon icon="lucide:loader-2" className="animate-spin text-xs" />
                      Revoking...
                    </>
                  ) : (
                    <>
                      <Icon icon="lucide:log-out" className="text-xs" />
                      Revoke
                    </>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button 
            onClick={onClose}
            className="min-h-11 px-5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================

const MyAccount: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState<string>('personal-info');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>('Ada Okafor');
  const [phoneNumber, setPhoneNumber] = useState<string>('+234 803 555 0148');
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [isManageSessionsModalOpen, setIsManageSessionsModalOpen] = useState<boolean>(false);

  // Additional interactive states
  const [isSavingProfile, setIsSavingProfile] = useState<boolean>(false);
  const [isSavingNotifications, setIsSavingNotifications] = useState<boolean>(false);
  const [emailAlerts, setEmailAlerts] = useState<boolean>(true);
  const [smsAlerts, setSmsAlerts] = useState<boolean>(false);
  const [pushNotifications, setPushNotifications] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initial values for cancel reset
  const initialFullName = 'Ada Okafor';
  const initialPhoneNumber = '+234 803 555 0148';

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleEditProfile = () => {
    setIsEditingProfile(!isEditingProfile);
  };

  const handleInputChange = (field: 'fullName' | 'phoneNumber', value: string) => {
    if (field === 'fullName') {
      setFullName(value);
    } else if (field === 'phoneNumber') {
      setPhoneNumber(value);
    }
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setTimeout(() => {
      setIsSavingProfile(false);
      setIsEditingProfile(false);
      showToast('Profile updated successfully!');
    }, 1200);
  };

  const handleCancelEdit = () => {
    setFullName(initialFullName);
    setPhoneNumber(initialPhoneNumber);
    setIsEditingProfile(false);
  };

  const handleSignOut = () => {
    showToast('Signing out... Redirecting to login.');
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  const handleSaveNotifications = () => {
    setIsSavingNotifications(true);
    setTimeout(() => {
      setIsSavingNotifications(false);
      showToast('Notification preferences updated!');
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground">
      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 bg-foreground text-background px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="text-lg" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)} 
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onSignOut={handleSignOut}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <Header 
            onMenuToggle={toggleMobileMenu} 
          />

          {/* Content Container */}
          <div className="p-5 md:p-8 max-w-[1440px] w-full mx-auto flex-1 flex flex-col">
            {/* Page Title & Actions */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">Personal Settings</p>
                <h1 className="mt-1 text-2xl md:text-3xl font-heading font-bold text-balance">My Account</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Manage your personal information, account security and notification preferences.
                </p>
              </div>
              <button 
                onClick={handleSignOut}
                className="min-h-11 rounded-lg border border-border px-4 flex items-center justify-center gap-2 text-sm font-semibold hover:bg-muted transition-colors text-destructive"
              >
                <Icon icon="lucide:log-out" className="text-lg" />
                Sign out
              </button>
            </div>

            {/* Tab Navigation */}
            <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />

            {/* Dynamic Content Grid based on Active Tab */}
            <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
              
              {/* Left/Main Column */}
              <section className="xl:col-span-2 space-y-6">
                {activeTab === 'personal-info' && (
                  <PersonalInfoCard 
                    fullName={fullName}
                    phoneNumber={phoneNumber}
                    isEditing={isEditingProfile}
                    onEditToggle={toggleEditProfile}
                    onSave={handleSaveChanges}
                    onCancel={handleCancelEdit}
                    onInputChange={handleInputChange}
                    isLoading={isSavingProfile}
                  />
                )}

                {activeTab === 'security' && (
                  <AccountSecurityCard 
                    onPasswordClick={() => setIsPasswordModalOpen(true)} 
                  />
                )}

                {activeTab === 'sessions' && (
                  <div className="space-y-6">
                    <ActiveSessionsCard 
                      onManageClick={() => setIsManageSessionsModalOpen(true)} 
                    />
                    <div className="rounded-xl border border-border bg-card p-5 md:p-6 shadow-sm">
                      <h3 className="text-base font-heading font-semibold text-foreground mb-3">Session History</h3>
                      <p className="text-sm text-muted-foreground mb-4">A history of devices that have accessed your account in the last 30 days.</p>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between items-center py-2 border-b border-border/50">
                          <div>
                            <p className="font-semibold">Chrome on Windows</p>
                            <p className="text-xs text-muted-foreground">Lagos, Nigeria · IP: 197.210.64.12</p>
                          </div>
                          <span className="text-xs text-muted-foreground">Yesterday, 14:20</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <div>
                            <p className="font-semibold">Safari on iPhone</p>
                            <p className="text-xs text-muted-foreground">Lagos, Nigeria · IP: 197.210.64.15</p>
                          </div>
                          <span className="text-xs text-muted-foreground">12 Nov, 09:15</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <NotificationPreferencesCard 
                    emailAlerts={emailAlerts}
                    setEmailAlerts={setEmailAlerts}
                    smsAlerts={smsAlerts}
                    setSmsAlerts={setSmsAlerts}
                    pushNotifications={pushNotifications}
                    setPushNotifications={setPushNotifications}
                    onSave={handleSaveNotifications}
                    isLoading={isSavingNotifications}
                  />
                )}
              </section>

              {/* Right/Sidebar Column */}
              <aside className="space-y-6">
                {/* Contextual cards based on active tab */}
                {activeTab === 'personal-info' && (
                  <>
                    <PolicyAlert />
                    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                      <h3 className="text-sm font-semibold text-foreground mb-3">Account Verification</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Icon icon="lucide:badge-check" className="text-tertiary text-2xl shrink-0" />
                        <p>Your account is fully verified and compliant with CADNA security standards.</p>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'security' && (
                  <>
                    <PrototypeStatesCard />
                    <div className="rounded-xl bg-secondary p-5 border border-primary/10">
                      <div className="flex gap-3">
                        <Icon icon="lucide:shield-alert" className="text-primary text-xl shrink-0 mt-0.5" />
                        <p className="text-sm text-secondary-foreground leading-relaxed">
                          Multi-Factor Authentication (MFA) is mandatory for all Logistics Managers. Recovery codes can be requested from IT Support.
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'sessions' && (
                  <>
                    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                      <h2 className="text-lg font-heading font-semibold text-foreground">Active sessions</h2>
                      <p className="mt-1 text-sm text-muted-foreground">Illustrative session management.</p>
                      <div className="mt-4 rounded-lg bg-muted p-4 border border-border">
                        <div className="flex items-center gap-2">
                          <Icon icon="lucide:monitor" className="text-primary text-lg" />
                          <p className="text-sm font-semibold text-foreground">Windows · Chrome</p>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">Lagos, Nigeria · Active now</p>
                        <Badge className="mt-3 inline-flex rounded-full bg-tertiary/10 px-2.5 py-0.5 text-xs font-semibold text-tertiary">
                          Current session
                        </Badge>
                      </div>
                      <button 
                        onClick={() => setIsManageSessionsModalOpen(true)}
                        className="mt-4 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2"
                      >
                        <Icon icon="lucide:settings-2" className="text-base" />
                        Manage sessions
                      </button>
                    </div>
                    <PrototypeStatesCard />
                  </>
                )}

                {activeTab === 'notifications' && (
                  <>
                    <PolicyAlert />
                    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                      <h3 className="text-sm font-semibold text-foreground mb-3">System Alerts</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Critical system maintenance and security alerts cannot be disabled and will always be sent to your work email.
                      </p>
                    </div>
                  </>
                )}
              </aside>

            </div>

            {/* Bottom Prototype Disclaimer */}
            <div className="mt-8 rounded-xl border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-lg font-heading font-semibold text-foreground">Prototype states</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Security tabs, password-change validation, authenticator management and session-revocation confirmation are represented as static UI states pending backend validation.
                  </p>
                </div>
                <Icon icon="lucide:shield" className="text-2xl text-primary shrink-0" />
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Modals */}
      <PasswordModal 
        isOpen={isPasswordModalOpen} 
        onClose={() => setIsPasswordModalOpen(false)} 
      />

      <ManageSessionsModal 
        isOpen={isManageSessionsModalOpen} 
        onClose={() => setIsManageSessionsModalOpen(false)} 
      />
    </div>
  );
};

export default MyAccount;