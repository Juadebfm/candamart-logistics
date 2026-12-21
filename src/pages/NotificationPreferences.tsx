import { Modal, NotificationRegion } from '../components/ui';
import { Badge, Select, Input } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Preference {
  id: number;
  alertType: string;
  subtext: string;
  inApp: 'Enabled' | 'Disabled';
  email: 'Enabled' | 'Digest' | 'Off';
  escalation: 'Immediately' | 'After 15 min' | 'After 30 min' | 'After 60 min' | 'Next shift' | 'No escalation';
}

interface QuietHours {
  start: string;
  end: string;
  timezone: string;
  schedule: string;
}

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

interface HeaderProps {
  isSaving: boolean;
  onSave: () => void;
}

interface PreferenceRowProps {
  preference: Preference;
  onChange: (id: number, field: keyof Preference, value: string) => void;
}

interface PreferencesTableProps {
  preferences: Preference[];
  onChange: (id: number, field: keyof Preference, value: string) => void;
}

interface EscalationCoverageCardProps {
  primaryContact: string;
  backupContact: string;
  timezone: string;
}

interface QuietHoursCardProps {
  quietHours: QuietHours;
  onEdit: () => void;
}

interface QuietHoursModalProps {
  isOpen: boolean;
  quietHours: QuietHours;
  onClose: () => void;
  onSave: (updated: QuietHours) => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const menuItems = [
    { name: 'Notification Centre', icon: 'lucide:bell' },
    { name: 'Logistics Settings', icon: 'lucide:settings' },
    { name: 'Notification Preferences', icon: 'lucide:mail' },
    { name: 'Integrations & Audit Logs', icon: 'lucide:layers' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col min-h-screen">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm">
        {menuItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 text-left transition-colors ${
                isActive
                  ? 'bg-secondary text-secondary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              {item.name}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ isSaving, onSave }) => {
  return (
    <header className="flex justify-between items-start">
      <div>
        <p className="text-sm text-muted-foreground">Configuration / Notifications</p>
        <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Notification Preferences</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Role-aware alert delivery for Ada Okafor’s Logistics Manager account.
        </p>
      </div>
      <button
        onClick={onSave}
        disabled={isSaving}
        className="min-h-11 rounded-lg bg-primary text-primary-foreground px-5 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
      >
        {isSaving ? (
          <>
            <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
            Saving...
          </>
        ) : (
          <>
            <Icon icon="lucide:save" className="w-4 h-4" />
            Save preferences
          </>
        )}
      </button>
    </header>
  );
};

const PreferenceRow: React.FC<PreferenceRowProps> = ({ preference, onChange }) => {
  return (
    <div className="grid grid-cols-12 items-center px-5 py-4 gap-4 hover:bg-muted/30 transition-colors">
      <div className="col-span-5">
        <p className="font-semibold text-foreground">{preference.alertType}</p>
        <p className="text-xs text-muted-foreground mt-1">{preference.subtext}</p>
      </div>
      
      {/* In-App Channel (Locked to Enabled for critical alerts) */}
      <div className="col-span-2 flex items-center">
        <Badge className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          {preference.inApp}
        </Badge>
      </div>

      {/* Email Channel Dropdown */}
      <div className="col-span-2">
        <Select
          value={preference.email}
          onChange={(e) => onChange(preference.id, 'email', e.target.value)}
          className="w-full max-w-[130px] bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        >
          <option value="Enabled">Enabled</option>
          <option value="Digest">Digest</option>
          <option value="Off">Off</option>
        </Select>
      </div>

      {/* Escalation Dropdown */}
      <div className="col-span-3">
        <Select
          value={preference.escalation}
          onChange={(e) => onChange(preference.id, 'escalation', e.target.value)}
          className="w-full max-w-[160px] bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        >
          <option value="Immediately">Immediately</option>
          <option value="After 15 min">After 15 min</option>
          <option value="After 30 min">After 30 min</option>
          <option value="After 60 min">After 60 min</option>
          <option value="Next shift">Next shift</option>
          <option value="No escalation">No escalation</option>
        </Select>
      </div>
    </div>
  );
};

const PreferencesTable: React.FC<PreferencesTableProps> = ({ preferences, onChange }) => {
  return (
    <section className="col-span-8 rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="p-5 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Delivery channels by alert type</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Critical operational alerts are retained in-app even when external channels are disabled.
        </p>
      </div>
      <div className="grid grid-cols-12 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground border-b border-border">
        <span className="col-span-5">ALERT TYPE</span>
        <span className="col-span-2">IN-APP</span>
        <span className="col-span-2">EMAIL</span>
        <span className="col-span-3">ESCALATION</span>
      </div>
      <div className="divide-y divide-border text-sm">
        {preferences.map((pref) => (
          <PreferenceRow key={pref.id} preference={pref} onChange={onChange} />
        ))}
      </div>
    </section>
  );
};

const EscalationCoverageCard: React.FC<EscalationCoverageCardProps> = ({
  primaryContact,
  backupContact,
  timezone,
}) => {
  return (
    <div className="rounded-xl bg-secondary text-secondary-foreground p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold flex items-center gap-2">
        <Icon icon="lucide:shield-alert" className="w-5 h-5 text-primary" />
        Escalation coverage
      </h2>
      <p className="mt-2 text-sm opacity-90">
        When an alert is not acknowledged, CADNA MART uses the configured operational roster—never an unverified contact list.
      </p>
      <div className="mt-5 space-y-3 text-sm border-t border-primary/10 pt-4">
        <div className="flex justify-between items-center">
          <span className="opacity-80">Primary</span>
          <span className="font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            {primaryContact}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="opacity-80">Backup</span>
          <span className="font-semibold">{backupContact}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="opacity-80">Shift timezone</span>
          <span className="font-semibold bg-primary/10 px-2 py-0.5 rounded text-xs">
            {timezone}
          </span>
        </div>
      </div>
    </div>
  );
};

const QuietHoursCard: React.FC<QuietHoursCardProps> = ({ quietHours, onEdit }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
        <Icon icon="lucide:moon" className="w-5 h-5 text-amber-500" />
        Quiet hours
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Operational alerts remain available in-app; only non-critical email digests defer.
      </p>
      <div className="mt-4 rounded-lg bg-muted p-4 text-sm border border-border/50">
        <p className="font-semibold text-foreground flex items-center gap-1.5">
          <Icon icon="lucide:clock" className="w-4 h-4 text-muted-foreground" />
          {quietHours.start}–{quietHours.end} {quietHours.timezone}
        </p>
        <p className="mt-1 text-xs text-muted-foreground pl-5.5">
          {quietHours.schedule}
        </p>
      </div>
      <button
        onClick={onEdit}
        className="mt-4 min-h-11 w-full rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-2"
      >
        <Icon icon="lucide:edit-2" className="w-4 h-4" />
        Edit quiet hours
      </button>
    </div>
  );
};

const PrivacyAuditCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
        <Icon icon="lucide:lock" className="w-5 h-5 text-muted-foreground" />
        Privacy &amp; audit
      </h2>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        Preference changes are logged against your administrator identity. Route and customer location content follows assigned role visibility.
      </p>
    </div>
  );
};

const QuietHoursModal: React.FC<QuietHoursModalProps> = ({
  isOpen,
  quietHours,
  onClose,
  onSave,
}) => {
  const [start, setStart] = useState(quietHours.start);
  const [end, setEnd] = useState(quietHours.end);
  const [timezone, setTimezone] = useState(quietHours.timezone);
  const [schedule, setSchedule] = useState(quietHours.schedule);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ start, end, timezone, schedule });
  };

  return (
    <Modal onClose={onClose} label=" Configure Quiet Hours">
      <div className="bg-card border border-border rounded-xl w-full max-w-md overflow-hidden shadow-xl animate-in fade-in zoom-in-95 duration-150">
        <div className="p-5 border-b border-border flex justify-between items-center">
          <h3 className="text-lg font-heading font-bold text-foreground flex items-center gap-2">
            <Icon icon="lucide:moon" className="text-amber-500 w-5 h-5" />
            Configure Quiet Hours
          </h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5">START TIME</label>
              <Input
                type="time"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5">END TIME</label>
              <Input
                type="time"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1.5">TIMEZONE</label>
            <Select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="WAT">WAT (West Africa Time)</option>
              <option value="GMT">GMT (Greenwich Mean Time)</option>
              <option value="EST">EST (Eastern Standard Time)</option>
              <option value="CET">CET (Central European Time)</option>
            </Select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1.5">SCHEDULE</label>
            <Select
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="Weekdays and weekends">Weekdays and weekends</option>
              <option value="Weekdays only">Weekdays only</option>
              <option value="Weekends only">Weekends only</option>
            </Select>
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const NotificationPreferences: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Notification Preferences');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isQuietHoursModalOpen, setIsQuietHoursModalOpen] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  // Preferences State
  const [preferences, setPreferences] = useState<Preference[]>([
    {
      id: 1,
      alertType: 'Critical delivery & capacity conflicts',
      subtext: 'Failed delivery, overload, restricted handling breach',
      inApp: 'Enabled',
      email: 'Enabled',
      escalation: 'Immediately',
    },
    {
      id: 2,
      alertType: 'Dispatch and driver assignment',
      subtext: 'Assignment, schedule, driver availability updates',
      inApp: 'Enabled',
      email: 'Digest',
      escalation: 'After 30 min',
    },
    {
      id: 3,
      alertType: 'Pickup and seller readiness',
      subtext: 'New request, collection readiness, partial pickup',
      inApp: 'Enabled',
      email: 'Off',
      escalation: 'No escalation',
    },
    {
      id: 4,
      alertType: 'Route, traffic and location risk',
      subtext: 'Route deviation, stale location, delivery delay',
      inApp: 'Enabled',
      email: 'Enabled',
      escalation: 'After 15 min',
    },
    {
      id: 5,
      alertType: 'Vehicle maintenance',
      subtext: 'Service due, inspection result, vehicle unavailable',
      inApp: 'Enabled',
      email: 'Digest',
      escalation: 'Next shift',
    },
    {
      id: 6,
      alertType: 'System and integration notices',
      subtext: 'Sync failures, access changes, configuration release',
      inApp: 'Enabled',
      email: 'Enabled',
      escalation: 'After 60 min',
    },
  ]);

  // Quiet Hours State
  const [quietHours, setQuietHours] = useState<QuietHours>({
    start: '22:00',
    end: '06:00',
    timezone: 'WAT',
    schedule: 'Weekdays and weekends',
  });

  // Event Handlers
  const handlePreferenceChange = (id: number, field: keyof Preference, value: string) => {
    setPreferences((prev) =>
      prev.map((pref) => (pref.id === id ? { ...pref, [field]: value } : pref))
    );
  };

  const handleSavePreferences = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setToastMessage('Notification preferences saved successfully!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1200);
  };

  const handleQuietHoursSave = (updatedQuietHours: QuietHours) => {
    setQuietHours(updatedQuietHours);
    setIsQuietHoursModalOpen(false);
    setToastMessage('Quiet hours updated successfully!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 p-7 max-w-[1450px]">
          {activeTab === 'Notification Preferences' ? (
            <>
              {/* Header */}
              <Header isSaving={isSaving} onSave={handleSavePreferences} />

              {/* Main Grid Layout */}
              <div className="grid grid-cols-12 gap-6 mt-7">
                {/* Left Column: Preferences Table */}
                <PreferencesTable preferences={preferences} onChange={handlePreferenceChange} />

                {/* Right Column: Sidebar Cards */}
                <aside className="col-span-4 space-y-5">
                  <EscalationCoverageCard
                    primaryContact="Ada Okafor"
                    backupContact="Chidi Musa"
                    timezone={quietHours.timezone}
                  />
                  <QuietHoursCard
                    quietHours={quietHours}
                    onEdit={() => setIsQuietHoursModalOpen(true)}
                  />
                  <PrivacyAuditCard />
                </aside>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Icon icon="lucide:construction" className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-heading font-bold text-foreground">Under Construction</h2>
              <p className="text-muted-foreground mt-2 max-w-md">
                The "{activeTab}" view is currently being configured. Please return to "Notification Preferences" to manage your alert delivery settings.
              </p>
              <button
                onClick={() => setActiveTab('Notification Preferences')}
                className="mt-5 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Back to Preferences
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Quiet Hours Modal */}
      <QuietHoursModal
        isOpen={isQuietHoursModalOpen}
        quietHours={quietHours}
        onClose={() => setIsQuietHoursModalOpen(false)}
        onSave={handleQuietHoursSave}
      />

      {/* Toast Notification */}
      {showToast && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
          <Icon icon="lucide:check-circle" className="text-emerald-400 w-5 h-5 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
          <button onClick={() => setShowToast(false)} className="text-slate-400 hover:text-white ml-2">
            <Icon icon="lucide:x" className="w-4 h-4" />
          </button>
        </NotificationRegion>
      )}
    </div>
  );
};

export default NotificationPreferences;