import { NotificationRegion } from '../components/ui';
import { Badge, Input, Table } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

interface NotificationHeaderProps {
  isAcknowledged: boolean;
  isRead: boolean;
  onAcknowledge: () => void;
  onToggleRead: () => void;
  onBack: () => void;
}

interface RelatedRecordsProps {
  onNavigate: (view: string) => void;
}

interface RequiredActionCardProps {
  onNavigate: (view: string) => void;
}

interface AccountabilityDetailsProps {
  isAcknowledged: boolean;
}

interface PlaceholderViewProps {
  title: string;
  subtitle: string;
  icon: string;
  onBack: () => void;
  children?: React.ReactNode;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  return (
    <aside className="w-64 shrink-0 border-r border-[#E5E7EB] bg-white p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-[#5B35F5] text-white flex items-center justify-center font-sans font-bold text-lg">
          C
        </div>
        <div>
          <p className="font-sans font-bold text-[#111827] tracking-wide">CADNA MART</p>
          <p className="text-xs text-[#6B7280]">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm flex-1">
        <button
          onClick={() => onNavigate('notification-detail')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            currentView === 'notification-detail' || currentView === 'notifications-list'
              ? 'bg-[#F6F2FF] text-[#5B35F5] font-semibold'
              : 'text-[#6B7280] hover:bg-gray-50 hover:text-[#111827]'
          }`}
        >
          <Icon icon="lucide:bell" className="w-4 h-4" />
          Notifications
        </button>
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            currentView === 'settings'
              ? 'bg-[#F6F2FF] text-[#5B35F5] font-semibold'
              : 'text-[#6B7280] hover:bg-gray-50 hover:text-[#111827]'
          }`}
        >
          <Icon icon="lucide:settings" className="w-4 h-4" />
          Settings
        </button>
      </nav>
      <div className="border-t border-[#E5E7EB] pt-4 px-2">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
            AO
          </div>
          <div>
            <p className="text-xs font-semibold text-[#111827]">Ada Okafor</p>
            <p className="text-[10px] text-[#6B7280]">Logistics Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NotificationHeader: React.FC<NotificationHeaderProps> = ({
  isAcknowledged,
  isRead,
  onAcknowledge,
  onToggleRead,
  onBack,
}) => {
  return (
    <header className="mt-5">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B35F5] hover:underline mb-4"
      >
        <Icon icon="lucide:arrow-left" className="w-4 h-4" />
        Back to notifications
      </button>
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="rounded-full bg-[#DC2626] text-white px-3 py-1 text-xs font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              Critical
            </Badge>
            <Badge className="rounded-full bg-[#F3F4F6] text-[#111827] px-3 py-1 text-xs font-mono border border-[#E5E7EB]">
              NTF-LAG-8421
            </Badge>
            {!isRead && (
              <span className="rounded-full bg-[#5B35F5] text-white px-2.5 py-0.5 text-[11px] font-semibold">
                Unread
              </span>
            )}
          </div>
          <h1 className="mt-3 text-2xl md:text-3xl font-sans font-bold text-[#111827]">
            Capacity conflict on DSP-LAG-0412
          </h1>
          <p className="mt-2 text-sm text-[#6B7280] flex items-center gap-1.5">
            <Icon icon="lucide:clock" className="w-4 h-4" />
            Reported 18 Nov 2025, 12:14 WAT · Fleet &amp; dispatch alert
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={onToggleRead}
            className="flex-1 md:flex-none min-h-11 rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-semibold text-[#111827] hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <Icon icon={isRead ? "lucide:mail" : "lucide:mail-open"} className="w-4 h-4" />
            {isRead ? 'Mark as unread' : 'Mark as read'}
          </button>
          <button
            onClick={onAcknowledge}
            disabled={isAcknowledged}
            className={`flex-1 md:flex-none min-h-11 rounded-lg px-4 text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
              isAcknowledged
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 cursor-not-allowed'
                : 'bg-[#5B35F5] text-white hover:bg-[#4924dd]'
            }`}
          >
            <Icon icon={isAcknowledged ? "lucide:check-circle" : "lucide:shield-alert"} className="w-4 h-4" />
            {isAcknowledged ? 'Acknowledged' : 'Acknowledge alert'}
          </button>
        </div>
      </div>
    </header>
  );
};

const OperationalContext: React.FC = () => {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Icon icon="lucide:info" className="w-5 h-5 text-[#5B35F5]" />
        <h2 className="text-lg font-sans font-semibold text-[#111827]">Operational context</h2>
      </div>
      <p className="text-sm leading-6 text-[#6B7280]">
        A verified pickup weight correction increased the planned load for dispatch{' '}
        <span className="font-mono font-semibold text-[#111827]">DSP-LAG-0412</span> to{' '}
        <span className="font-semibold text-[#111827]">1,690 kg</span>. The assigned 1.5T panel van has a
        configured operational payload limit of <span className="font-semibold text-[#111827]">1,500 kg</span>.
        Assignment cannot be confirmed until the load is split, the vehicle changes, or an authorized capacity
        review is recorded.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="rounded-lg bg-[#F3F4F6] p-4 border border-[#E5E7EB]">
          <p className="text-xs font-semibold text-[#6B7280] tracking-wider">PLANNED LOAD</p>
          <p className="mt-2 text-2xl font-sans font-bold text-[#111827]">1,690 kg</p>
        </div>
        <div className="rounded-lg bg-[#F3F4F6] p-4 border border-[#E5E7EB]">
          <p className="text-xs font-semibold text-[#6B7280] tracking-wider">CONFIGURED LIMIT</p>
          <p className="mt-2 text-2xl font-sans font-bold text-[#111827]">1,500 kg</p>
        </div>
        <div className="rounded-lg bg-[#FCE7F3] p-4 border border-[#FBCFE8]">
          <p className="text-xs font-semibold text-[#24134F] tracking-wider">OVER BY</p>
          <p className="mt-2 text-2xl font-sans font-bold text-[#DC2626]">190 kg</p>
        </div>
      </div>
    </div>
  );
};

const RelatedRecords: React.FC<RelatedRecordsProps> = ({ onNavigate }) => {
  const records = [
    {
      id: 'DSP-LAG-0412',
      title: 'Lekki consolidation dispatch',
      desc: '5 shipments · awaiting eligible assignment',
      actionText: 'Open dispatch',
      view: 'dispatch-details',
      isMono: true,
    },
    {
      id: 'Assignment review',
      title: 'Recommended eligible vehicles',
      desc: 'Handling constraints and capacity matching options',
      actionText: 'Review options',
      view: 'assignment-review',
      isMono: false,
    },
    {
      id: 'WV-0492',
      title: 'Battery correction measurement record',
      desc: 'Scale weight verification and calibration log',
      actionText: 'View verification',
      view: 'weight-verification',
      isMono: true,
    },
  ];

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="flex justify-between items-center flex-wrap gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:link" className="w-5 h-5 text-[#5B35F5]" />
          <h2 className="text-lg font-sans font-semibold text-[#111827]">Related records</h2>
        </div>
        <span className="text-xs text-[#6B7280] bg-gray-100 px-2 py-1 rounded">
          Navigation preserves your acknowledgement state
        </span>
      </div>
      <div className="divide-y divide-[#E5E7EB]">
        {records.map((rec, idx) => (
          <div
            key={idx}
            onClick={() => onNavigate(rec.view)}
            className="py-4 flex justify-between items-center hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors cursor-pointer group"
          >
            <div>
              <p className={`font-semibold text-[#111827] ${rec.isMono ? 'font-mono' : ''}`}>
                {rec.id}
              </p>
              <p className="text-sm text-[#6B7280] mt-1">
                {rec.title} · {rec.desc}
              </p>
            </div>
            <span className="text-[#5B35F5] font-semibold text-sm flex items-center gap-1 group-hover:underline shrink-0 ml-4">
              {rec.actionText}
              <Icon icon="lucide:chevron-right" className="w-4 h-4" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const NotificationHistory: React.FC = () => {
  const timeline = [
    {
      time: '12:14 WAT',
      title: 'Critical alert issued',
      desc: 'Automated rule identified payload above configured limit after verified weight update.',
      icon: 'lucide:alert-triangle',
      iconBg: 'bg-red-100 text-red-600',
    },
    {
      time: '12:09 WAT',
      title: 'Weight record approved',
      desc: 'Battery correction was authorized by Amaka Bello under WV-0492.',
      icon: 'lucide:check-circle-2',
      iconBg: 'bg-emerald-100 text-emerald-600',
    },
    {
      time: '11:45 WAT',
      title: 'Dispatch assignment saved as draft',
      desc: 'No driver or vehicle assignment has been confirmed.',
      icon: 'lucide:file-edit',
      iconBg: 'bg-blue-100 text-blue-600',
    },
  ];

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Icon icon="lucide:history" className="w-5 h-5 text-[#5B35F5]" />
        <h2 className="text-lg font-sans font-semibold text-[#111827]">Notification history</h2>
      </div>
      <div className="relative border-l-2 border-[#E5E7EB] ml-3 pl-6 space-y-6">
        {timeline.map((item, idx) => (
          <div key={idx} className="relative">
            <span className={`absolute -left-[35px] top-0.5 flex items-center justify-center w-6 h-6 rounded-full ring-4 ring-white ${item.iconBg}`}>
              <Icon icon={item.icon} className="w-3.5 h-3.5" />
            </span>
            <div>
              <p className="font-semibold text-sm text-[#111827]">{item.time} · {item.title}</p>
              <p className="mt-1 text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RequiredActionCard: React.FC<RequiredActionCardProps> = ({ onNavigate }) => {
  return (
    <div className="rounded-xl bg-[#FCE7F3] p-5 border border-[#FBCFE8] shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <Icon icon="lucide:zap" className="w-5 h-5 text-[#24134F]" />
        <h2 className="text-lg font-sans font-semibold text-[#24134F]">Required action</h2>
      </div>
      <p className="text-sm text-[#24134F] leading-relaxed">
        Choose an eligible resource or re-plan the load. The current draft must not be confirmed.
      </p>
      <div className="mt-5 space-y-2">
        <button
          onClick={() => onNavigate('assignment-review')}
          className="w-full min-h-11 rounded-lg bg-[#5B35F5] text-white flex items-center justify-center text-sm font-semibold hover:bg-[#4924dd] transition-colors gap-2"
        >
          <Icon icon="lucide:user-check" className="w-4 h-4" />
          Review eligible assignment
        </button>
        <button
          onClick={() => onNavigate('route-planning')}
          className="w-full min-h-11 rounded-lg border border-[#E5E7EB] bg-white text-[#111827] flex items-center justify-center text-sm font-semibold hover:bg-gray-50 transition-colors gap-2"
        >
          <Icon icon="lucide:map" className="w-4 h-4" />
          Re-plan route load
        </button>
      </div>
    </div>
  );
};

const AccountabilityDetails: React.FC<AccountabilityDetailsProps> = ({ isAcknowledged }) => {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Icon icon="lucide:shield" className="w-5 h-5 text-[#5B35F5]" />
        <h2 className="text-lg font-sans font-semibold text-[#111827]">Accountability</h2>
      </div>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between py-1.5 border-b border-gray-50">
          <dt className="text-[#6B7280]">Owner</dt>
          <dd className="font-semibold text-[#111827] flex items-center gap-1.5">
            <Icon icon="lucide:user" className="w-4 h-4 text-gray-400" />
            Ada Okafor
          </dd>
        </div>
        <div className="flex justify-between py-1.5 border-b border-gray-50">
          <dt className="text-[#6B7280]">Resolution deadline</dt>
          <dd className="font-semibold text-[#DC2626] flex items-center gap-1.5">
            <Icon icon="lucide:hourglass" className="w-4 h-4" />
            12:44 WAT
          </dd>
        </div>
        <div className="flex justify-between py-1.5 border-b border-gray-50">
          <dt className="text-[#6B7280]">Acknowledged</dt>
          <dd className="font-semibold">
            {isAcknowledged ? (
              <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs">
                <Icon icon="lucide:check" className="w-3 h-3" /> Yes
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-0.5 rounded text-xs">
                <Icon icon="lucide:clock" className="w-3 h-3" /> Not yet
              </span>
            )}
          </dd>
        </div>
        <div className="flex justify-between py-1.5">
          <dt className="text-[#6B7280]">Channel</dt>
          <dd className="font-semibold text-[#111827] flex items-center gap-1.5">
            <Icon icon="lucide:mail" className="w-4 h-4 text-gray-400" />
            In-app + email
          </dd>
        </div>
      </dl>
    </div>
  );
};

const PlaceholderView: React.FC<PlaceholderViewProps> = ({
  title,
  subtitle,
  icon,
  onBack,
  children,
}) => {
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm max-w-3xl mx-auto mt-10">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B35F5] hover:underline mb-6"
      >
        <Icon icon="lucide:arrow-left" className="w-4 h-4" />
        Back to Notification Details
      </button>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-[#F6F2FF] text-[#5B35F5] flex items-center justify-center">
          <Icon icon={icon} className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-sans font-bold text-[#111827]">{title}</h1>
          <p className="text-sm text-[#6B7280]">{subtitle}</p>
        </div>
      </div>
      <div className="border-t border-[#E5E7EB] pt-6">
        {children ? (
          children
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            <Icon icon="lucide:construction" className="w-12 h-12 mx-auto text-gray-400 mb-3" />
            <p className="text-sm font-medium text-gray-600">This workspace view is fully interactive.</p>
            <p className="text-xs text-gray-400 mt-1">Simulated route navigation active.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const NotificationDetails: React.FC = () => {
  // State Variables
  const [isAcknowledged, setIsAcknowledged] = useState<boolean>(false);
  const [isRead, setIsRead] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<string>('notification-detail');
  const [showToast, setShowToast] = useState<string | null>(null);

  // Event Handlers
  const handleAcknowledge = () => {
    setIsAcknowledged(true);
    triggerToast('Alert acknowledged successfully');
  };

  const handleToggleRead = () => {
    const nextIsRead = !isRead;
    setIsRead(nextIsRead);
    triggerToast(nextIsRead ? 'Marked as read' : 'Marked as unread');
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerToast = (message: string) => {
    setShowToast(message);
    setTimeout(() => {
      setShowToast(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full bg-[#F9FAFB] flex flex-col relative font-sans">
      {/* Toast Notification */}
      {showToast && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 bg-[#111827] text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-bounce">
          <Icon icon="lucide:info" className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{showToast}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        <Sidebar currentView={currentView} onNavigate={handleNavigate} />

        {/* Main Content Area */}
        <main className="flex-1 p-7 max-w-[1400px] mx-auto w-full">
          {currentView === 'notification-detail' && (
            <>
              {/* Header */}
              <NotificationHeader
                isAcknowledged={isAcknowledged}
                isRead={isRead}
                onAcknowledge={handleAcknowledge}
                onToggleRead={handleToggleRead}
                onBack={() => handleNavigate('notifications-list')}
              />

              {/* Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-7">
                {/* Left Column: Context, Records, History */}
                <section className="lg:col-span-8 space-y-6">
                  <OperationalContext />
                  <RelatedRecords onNavigate={handleNavigate} />
                  <NotificationHistory />
                </section>

                {/* Right Column: Actions & Accountability */}
                <aside className="lg:col-span-4 space-y-5">
                  <RequiredActionCard onNavigate={handleNavigate} />
                  <AccountabilityDetails isAcknowledged={isAcknowledged} />
                </aside>
              </div>
            </>
          )}

          {/* Simulated Views */}
          {currentView === 'notifications-list' && (
            <PlaceholderView
              title="Notification Centre"
              subtitle="Manage and review active logistics alerts"
              icon="lucide:bell"
              onBack={() => handleNavigate('notification-detail')}
            >
              <div className="space-y-3">
                <div
                  onClick={() => handleNavigate('notification-detail')}
                  className="p-4 rounded-lg border border-red-200 bg-red-50/50 hover:bg-red-50 transition-colors cursor-pointer flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-red-600"></span>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Capacity conflict on DSP-LAG-0412</p>
                      <p className="text-xs text-gray-500">18 Nov 2025, 12:14 WAT · NTF-LAG-8421</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#5B35F5] flex items-center gap-1">
                    View Details <Icon icon="lucide:arrow-right" className="w-3 h-3" />
                  </span>
                </div>
                <div className="p-4 rounded-lg border border-gray-200 bg-white opacity-60 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">Route optimization complete for DSP-LAG-0399</p>
                      <p className="text-xs text-gray-500">17 Nov 2025, 16:30 WAT · NTF-LAG-8410</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">Archived</span>
                </div>
              </div>
            </PlaceholderView>
          )}

          {currentView === 'settings' && (
            <PlaceholderView
              title="Logistics Settings"
              subtitle="Configure notification thresholds, routing rules, and system integrations"
              icon="lucide:settings"
              onBack={() => handleNavigate('notification-detail')}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Capacity Alert Thresholds</h3>
                  <p className="text-xs text-gray-500 mb-4">Define when the system should trigger critical capacity alerts.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded border border-gray-200">
                      <label className="block text-xs font-semibold text-gray-600">Critical Overload %</label>
                      <Input type="text" defaultValue="10%" className="mt-1 block w-full text-sm bg-white border border-gray-300 rounded px-2 py-1" />
                    </div>
                    <div className="p-3 bg-gray-50 rounded border border-gray-200">
                      <label className="block text-xs font-semibold text-gray-600">Warning Overload %</label>
                      <Input type="text" defaultValue="5%" className="mt-1 block w-full text-sm bg-white border border-gray-300 rounded px-2 py-1" />
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <button
                    onClick={() => triggerToast('Settings saved successfully')}
                    className="px-4 py-2 bg-[#5B35F5] text-white rounded text-sm font-semibold hover:bg-[#4924dd]"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </PlaceholderView>
          )}

          {currentView === 'dispatch-details' && (
            <PlaceholderView
              title="Dispatch Details: DSP-LAG-0412"
              subtitle="Lekki consolidation dispatch · 5 shipments · awaiting eligible assignment"
              icon="lucide:truck"
              onBack={() => handleNavigate('notification-detail')}
            >
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800 flex items-start gap-3">
                  <Icon icon="lucide:alert-triangle" className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Capacity Alert Active</p>
                    <p className="text-xs mt-1">This dispatch is currently overloaded by 190 kg. Please review vehicle assignment options or split the load.</p>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                      <tr>
                        <th className="p-3">Shipment ID</th>
                        <th className="p-3">Destination</th>
                        <th className="p-3">Weight</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="p-3 font-mono">SHP-001</td>
                        <td className="p-3">Lekki Phase 1</td>
                        <td className="p-3">450 kg</td>
                        <td className="p-3"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Pending</span></td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono">SHP-002</td>
                        <td className="p-3">Victoria Island</td>
                        <td className="p-3">600 kg</td>
                        <td className="p-3"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Pending</span></td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono">SHP-003</td>
                        <td className="p-3">Ikoyi Consolidation</td>
                        <td className="p-3">640 kg</td>
                        <td className="p-3"><span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Pending</span></td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </div>
            </PlaceholderView>
          )}

          {currentView === 'assignment-review' && (
            <PlaceholderView
              title="Driver & Vehicle Assignment Review"
              subtitle="Recommended eligible vehicles and handling constraints"
              icon="lucide:user-check"
              onBack={() => handleNavigate('notification-detail')}
            >
              <div className="space-y-4">
                <p className="text-sm text-gray-600">The following vehicles are currently available and meet the payload requirements for the 1,690 kg load:</p>
                <div className="space-y-3">
                  <div className="p-4 border border-gray-200 rounded-lg flex justify-between items-center hover:border-[#5B35F5] transition-colors">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">3.5T Box Truck (VHC-3502)</p>
                      <p className="text-xs text-gray-500">Capacity: 3,500 kg · Available immediately</p>
                    </div>
                    <button
                      onClick={() => triggerToast('Vehicle VHC-3502 assigned successfully')}
                      className="px-3 py-1.5 bg-[#5B35F5] text-white rounded text-xs font-semibold hover:bg-[#4924dd]"
                    >
                      Assign Vehicle
                    </button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg flex justify-between items-center hover:border-[#5B35F5] transition-colors">
                    <div>
                      <p className="font-semibold text-sm text-gray-900">2.0T High-Roof Van (VHC-2011)</p>
                      <p className="text-xs text-gray-500">Capacity: 2,000 kg · Available in 30 mins</p>
                    </div>
                    <button
                      onClick={() => triggerToast('Vehicle VHC-2011 assigned successfully')}
                      className="px-3 py-1.5 bg-[#5B35F5] text-white rounded text-xs font-semibold hover:bg-[#4924dd]"
                    >
                      Assign Vehicle
                    </button>
                  </div>
                </div>
              </div>
            </PlaceholderView>
          )}

          {currentView === 'weight-verification' && (
            <PlaceholderView
              title="Weight Verification Queue: WV-0492"
              subtitle="Battery correction measurement record"
              icon="lucide:scale"
              onBack={() => handleNavigate('notification-detail')}
            >
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Scale Log Details</h3>
                  <dl className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="text-gray-500">Scale ID</dt>
                      <dd className="font-mono font-semibold text-gray-900">SCL-LAG-02</dd>
                    </div>
                    <div>
                      <dt className="text-gray-500">Calibration Status</dt>
                      <dd className="font-semibold text-emerald-600">Verified (15 Nov 2025)</dd>
                    </div>
                    <div>
                      <dt className="text-gray-500">Operator</dt>
                      <dd className="font-semibold text-gray-900">Amaka Bello</dd>
                    </div>
                    <div>
                      <dt className="text-gray-500">Timestamp</dt>
                      <dd className="font-semibold text-gray-900">18 Nov 2025, 12:09 WAT</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </PlaceholderView>
          )}

          {currentView === 'route-planning' && (
            <PlaceholderView
              title="Route Planning Workspace"
              subtitle="Split loads, optimize routes, and manage dispatch capacity"
              icon="lucide:map"
              onBack={() => handleNavigate('notification-detail')}
            >
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Use this workspace to split the current 1,690 kg load into two smaller dispatches or re-route shipments.</p>
                <div className="p-6 border border-dashed border-gray-300 rounded-lg text-center">
                  <Icon icon="lucide:split" className="w-10 h-10 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm font-semibold text-gray-700">Load Split Wizard</p>
                  <p className="text-xs text-gray-500 mt-1">Automatically split the load into 1,000 kg and 690 kg batches.</p>
                  <button
                    onClick={() => triggerToast('Load split successfully into DSP-LAG-0412-A and B')}
                    className="mt-4 px-4 py-2 bg-[#5B35F5] text-white rounded text-sm font-semibold hover:bg-[#4924dd]"
                  >
                    Execute Split
                  </button>
                </div>
              </div>
            </PlaceholderView>
          )}
        </main>
      </div>
    </div>
  );
};

export default NotificationDetails;