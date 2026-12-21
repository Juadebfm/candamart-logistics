import { NotificationRegion, Modal } from '../components/ui';
import { Input, Badge, Table, Textarea, Select } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface ChecklistItem {
  id: number;
  label: string;
  checked: boolean;
}

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

interface PickupHeaderProps {
  onReportIssue: () => void;
  onReschedule: () => void;
  onConfirm: () => void;
  isConfirming: boolean;
}

interface CollectionStatusCardProps {
  collectedCount: number;
  totalCount: number;
}

interface AssignmentCardProps {}

interface SellerAddressCardProps {}

interface OrderItemsTableProps {}

interface CollectionChecklistProps {
  items: ChecklistItem[];
  onToggle: (id: number) => void;
  onEdit: () => void;
}

interface PickupHistoryProps {
  history: Array<{ id: number; title: string; time: string; desc: string; type: 'primary' | 'success' | 'muted' }>;
}

interface ProofOfPickupProps {
  onViewEvidence: () => void;
}

interface OperationalActionsProps {
  onAction: (actionName: string) => void;
}

interface ConfirmationDrawerProps {
  authorizedBy: string;
  onAuthorizedByChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  followUpAction: string;
  isFollowUpDropdownOpen: boolean;
  onToggleFollowUpDropdown: () => void;
  onSelectFollowUpAction: (action: string) => void;
  operationalNote: string;
  onOperationalNoteChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onConfirm: () => void;
  isConfirming: boolean;
}

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: 'lucide:layout-dashboard' },
    { id: 'orders', label: 'Orders & Shipments', icon: 'lucide:package' },
    { id: 'delivery', label: 'Delivery Planning', icon: 'lucide:route' },
    { id: 'pickup', label: 'Pickup Management', icon: 'lucide:map-pin' },
    { id: 'tracking', label: 'Live Tracking', icon: 'lucide:activity' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-5 text-sm flex-1">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold text-muted-foreground tracking-wider">OPERATIONS</p>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full min-h-10 px-3 rounded-lg flex items-center gap-3 transition-colors text-left ${
                    isActive
                      ? 'bg-secondary text-secondary-foreground font-semibold'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">EVIDENCE RULE</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Photo and authorized confirmation required for collection completion.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center gap-5 sticky top-0 z-10">
      <div className="text-sm text-muted-foreground">
        <span className="text-primary font-medium cursor-pointer hover:underline">Pickup management</span>
        <span className="px-2">/</span>
        <span className="font-medium text-foreground">PU-LAG-4064</span>
      </div>
      <div className="ml-auto w-80 h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-sm text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <Icon icon="lucide:search" className="text-lg" />
        <Input
          type="text"
          placeholder="Search pickup, seller, order…"
          value={searchQuery}
          onChange={onSearchChange}
          className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
        />
      </div>
      <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 transition-colors relative">
        <Icon icon="lucide:bell" className="text-xl text-foreground" />
        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
      </button>
      <div className="flex items-center gap-2 border-l border-border pl-4">
        <img
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
          alt="Ada Okafor"
          className="h-9 w-9 rounded-full object-cover"
        />
        <div>
          <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
          <p className="text-xs text-muted-foreground">Logistics Manager</p>
        </div>
      </div>
    </header>
  );
};

const PickupHeader: React.FC<PickupHeaderProps> = ({
  onReportIssue,
  onReschedule,
  onConfirm,
  isConfirming,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div>
        <button className="text-sm text-primary font-semibold flex gap-1 items-center hover:underline">
          <Icon icon="lucide:arrow-left" />
          Pickup queue
        </button>
        <div className="mt-3 flex gap-3 items-center flex-wrap">
          <h1 className="text-2xl font-heading font-bold text-foreground">PU-LAG-4064</h1>
          <span className="rounded-full bg-accent text-accent-foreground px-3 py-1 text-sm font-semibold">
            Partial collection
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Yaba Battery &amp; Filters · 31 Herbert Macaulay Way, Yaba · Scheduled 11:30–12:00 WAT
        </p>
      </div>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={onReportIssue}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
        >
          Report issue
        </button>
        <button
          onClick={onReschedule}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
        >
          Reschedule
        </button>
        <button
          onClick={onConfirm}
          disabled={isConfirming}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold shadow-md hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isConfirming ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin" />
              Confirming...
            </>
          ) : (
            'Confirm collection'
          )}
        </button>
      </div>
    </div>
  );
};

const CollectionStatusCard: React.FC<CollectionStatusCardProps> = ({ collectedCount, totalCount }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-primary tracking-wider">COLLECTION STATUS</p>
          <h2 className="mt-2 text-lg font-heading font-semibold text-foreground">
            {collectedCount} of {totalCount} packages collected and sealed
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Two oil-filter cartons remain pending count confirmation. Do not mark the seller fully collected.
          </p>
        </div>
        <div className="lg:text-right">
          <p className="text-xs text-muted-foreground">Actual collected weight</p>
          <p className="mt-1 text-2xl font-heading font-bold text-foreground">23.4 kg</p>
          <p className="mt-1 text-xs text-muted-foreground">Expected illustrative weight: 30.0 kg</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Expected packages</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{totalCount}</p>
        </div>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Collected packages</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">{collectedCount}</p>
        </div>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Expected dimensions</p>
          <p className="mt-1 text-xl font-heading font-bold text-foreground">60 × 42 × 34 cm</p>
        </div>
        <div className="rounded-lg bg-accent p-4">
          <p className="text-xs text-accent-foreground font-semibold">Open exception</p>
          <p className="mt-1 text-xl font-heading font-bold text-accent-foreground">Count mismatch</p>
        </div>
      </div>
    </div>
  );
};

const AssignmentCard: React.FC<AssignmentCardProps> = () => {
  return (
    <aside className="rounded-xl bg-primary text-primary-foreground p-6 shadow-md flex flex-col justify-between h-full">
      <div>
        <p className="text-xs font-semibold opacity-80 tracking-wider">ASSIGNMENT</p>
        <p className="mt-2 text-lg font-heading font-bold">Michael Eze · Van 12</p>
        <p className="mt-2 text-sm opacity-80">Arrived 11:36 WAT</p>
      </div>
      <div className="mt-5 pt-4 border-t border-primary-foreground/20">
        <p className="text-xs opacity-80">Route group</p>
        <p className="mt-1 text-sm font-semibold">Ikeja → Gbagada → Yaba → Lekki</p>
      </div>
    </aside>
  );
};

const SellerAddressCard: React.FC<SellerAddressCardProps> = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Seller and pickup address</h2>
          <p className="mt-1 text-sm text-muted-foreground">Operational contact and collection requirements.</p>
        </div>
        <Icon icon="lucide:map-pin" className="text-primary text-xl" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 text-sm">
        <div>
          <p className="text-xs font-semibold text-muted-foreground tracking-wider">SELLER</p>
          <p className="mt-2 font-semibold text-foreground">Yaba Battery &amp; Filters</p>
          <p className="mt-1 text-muted-foreground">Seller ID · SEL-100832</p>
          <p className="mt-4 text-xs font-semibold text-muted-foreground tracking-wider">CONTACT PERSON</p>
          <p className="mt-1 font-semibold text-foreground">Amaka Nwachukwu</p>
          <p className="mt-1 text-muted-foreground">+234 806 774 5027</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground tracking-wider">PICKUP ADDRESS</p>
          <p className="mt-2 font-semibold text-foreground">31 Herbert Macaulay Way, Yaba</p>
          <p className="mt-1 text-muted-foreground">Lagos Mainland, Lagos · 101245</p>
          <p className="mt-4 text-xs text-foreground bg-muted p-3 rounded-lg border border-border">
            <span className="font-semibold text-primary">Instructions:</span> Use rear loading bay. Battery must remain upright and strapped.
          </p>
        </div>
      </div>
    </div>
  );
};

const OrderItemsTable: React.FC<OrderItemsTableProps> = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Associated order items</h2>
          <p className="mt-1 text-sm text-muted-foreground">Expected items and illustrative shipping specifications.</p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">
          3 customer orders
        </Badge>
      </div>
      <div className="mt-5 rounded-lg border border-border overflow-x-auto">
        <Table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-muted text-xs font-semibold text-muted-foreground border-b border-border">
              <th className="px-4 py-3 col-span-2">ORDER / PRODUCT</th>
              <th className="px-4 py-3">QTY</th>
              <th className="px-4 py-3">EXPECTED</th>
              <th className="px-4 py-3">ACTUAL</th>
              <th className="px-4 py-3">COLLECTION</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-border">
            <tr>
              <td className="px-4 py-4">
                <p className="font-semibold text-foreground">SO-98421-C · 75Ah Battery</p>
                <p className="mt-1 text-muted-foreground">Illustrative: 18.0 kg · 42 × 25 × 23 cm</p>
              </td>
              <td className="px-4 py-4 text-foreground">1</td>
              <td className="px-4 py-4 text-foreground">1 pkg</td>
              <td className="px-4 py-4 text-foreground">1 pkg · 17.8 kg</td>
              <td className="px-4 py-4">
                <span className="text-tertiary font-semibold flex items-center gap-1">
                  <Icon icon="lucide:check-circle" /> Collected
                </span>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-4">
                <p className="font-semibold text-foreground">SO-98421-C · Engine oil filter</p>
                <p className="mt-1 text-muted-foreground">Illustrative: 2.0 kg · 28 × 20 × 18 cm</p>
              </td>
              <td className="px-4 py-4 text-foreground">6</td>
              <td className="px-4 py-4 text-foreground">2 cartons</td>
              <td className="px-4 py-4 text-foreground">1 carton · 5.6 kg</td>
              <td className="px-4 py-4">
                <span className="text-primary font-semibold flex items-center gap-1">
                  <Icon icon="lucide:alert-circle" /> Partial
                </span>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-4">
                <p className="font-semibold text-foreground">SO-98512-A · Cabin filter</p>
                <p className="mt-1 text-muted-foreground">Illustrative: 1.4 kg · 30 × 22 × 12 cm</p>
              </td>
              <td className="px-4 py-4 text-foreground">4</td>
              <td className="px-4 py-4 text-foreground">1 pkg</td>
              <td className="px-4 py-4 text-foreground">1 pkg · Pending seal</td>
              <td className="px-4 py-4">
                <span className="text-muted-foreground font-semibold flex items-center gap-1">
                  <Icon icon="lucide:clock" /> Pending
                </span>
              </td>
            </tr>
          </tbody>
        </Table>
      </div>
      <div className="mt-4 rounded-lg bg-accent p-4 flex gap-3 border border-accent-foreground/10">
        <Icon icon="lucide:circle-alert" className="text-destructive text-lg shrink-0 mt-0.5" />
        <p className="text-sm text-accent-foreground">
          Partial pickup is explicit: collected packages can proceed only after the uncollected cartons are linked to a follow-up collection or approved split shipment.
        </p>
      </div>
    </div>
  );
};

const CollectionChecklist: React.FC<CollectionChecklistProps> = ({ items, onToggle, onEdit }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Collection checklist</h2>
          <p className="mt-1 text-sm text-muted-foreground">Driver and seller execution checks.</p>
        </div>
        <button onClick={onEdit} className="text-sm text-primary font-semibold hover:underline">
          Edit checklist
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 text-sm">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onToggle(item.id)}
            className={`rounded-lg p-3 flex items-center gap-3 text-left transition-all border ${
              item.checked
                ? 'bg-muted border-border text-foreground'
                : 'bg-accent/30 border-accent text-accent-foreground'
            }`}
          >
            <Icon
              icon={item.checked ? 'lucide:circle-check' : 'lucide:clock'}
              className={`text-lg shrink-0 ${item.checked ? 'text-tertiary' : 'text-destructive'}`}
            />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const PickupHistory: React.FC<PickupHistoryProps> = ({ history }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Pickup history</h2>
      <div className="mt-5 space-y-4 relative before:absolute before:bottom-2 before:top-2 before:left-[5px] before:w-[1px] before:bg-border">
        {history.map((item) => (
          <div key={item.id} className="flex gap-3 relative">
            <span
              className={`h-2.5 w-2.5 mt-1.5 rounded-full shrink-0 z-10 ${
                item.type === 'primary'
                  ? 'bg-primary'
                  : item.type === 'success'
                  ? 'bg-tertiary'
                  : 'bg-muted-foreground'
              }`}
            ></span>
            <div>
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.time} · {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProofOfPickup: React.FC<ProofOfPickupProps> = ({ onViewEvidence }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Proof of pickup</h2>
      <div className="mt-4 h-32 rounded-lg bg-muted flex flex-col items-center justify-center text-center border border-dashed border-border p-4">
        <Icon icon="lucide:camera" className="text-2xl text-primary" />
        <p className="mt-2 text-sm font-semibold text-foreground">3 evidence photos attached</p>
        <p className="mt-1 text-xs text-muted-foreground">Sealed battery and carton labels</p>
      </div>
      <button
        onClick={onViewEvidence}
        className="mt-4 w-full min-h-11 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
      >
        View evidence
      </button>
    </div>
  );
};

const OperationalActionsProps: React.FC<OperationalActionsProps> = ({ onAction }) => {
  const actions = [
    { name: 'Confirm readiness', icon: 'lucide:check-circle' },
    { name: 'Report weight discrepancy', icon: 'lucide:scale' },
    { name: 'Report damaged package', icon: 'lucide:package-x' },
    { name: 'Record failed pickup', icon: 'lucide:x-circle' },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Operational actions</h2>
      <div className="mt-4 space-y-2">
        {actions.map((action) => (
          <button
            key={action.name}
            onClick={() => onAction(action.name)}
            className="w-full min-h-11 rounded-lg border border-border text-left px-3 text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground"
          >
            <Icon icon={action.icon} className="text-muted-foreground text-lg" />
            {action.name}
          </button>
        ))}
      </div>
    </div>
  );
};

const ConfirmationDrawer: React.FC<ConfirmationDrawerProps> = ({
  authorizedBy,
  onAuthorizedByChange,
  followUpAction,
  isFollowUpDropdownOpen,
  onToggleFollowUpDropdown,
  onSelectFollowUpAction,
  operationalNote,
  onOperationalNoteChange,
  onConfirm,
  isConfirming,
}) => {
  const dropdownOptions = [
    'Schedule remaining cartons',
    'Return remaining to inventory',
    'Cancel remaining items',
    'Escalate to support',
  ];

  return (
    <section className="mt-6 rounded-xl border border-border bg-card overflow-hidden shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6">
          <p className="text-xs font-semibold text-primary tracking-wider">CONFIRMATION DRAWER / PREVIEW</p>
          <h2 className="mt-2 text-lg font-heading font-semibold text-foreground">Confirm partial collection</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            This contextual drawer documents the evidence, authorized confirmation and follow-up needed before updating the pickup status.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <label className="text-sm font-semibold text-foreground block">
              Authorized by
              <Input
                className="mt-2 w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                value={authorizedBy}
                onChange={onAuthorizedByChange}
                placeholder="Name of authorizer"
              />
            </label>
            <div className="text-sm font-semibold text-foreground relative">
              <span className="block">Follow-up action</span>
              <button
                onClick={onToggleFollowUpDropdown}
                className="mt-2 w-full h-11 rounded-lg border border-input px-3 text-left text-sm flex justify-between items-center bg-background text-foreground hover:bg-muted/30 transition-colors"
              >
                {followUpAction}
                <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
              </button>
              {isFollowUpDropdownOpen && (
                <div className="absolute left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-20 overflow-hidden">
                  {dropdownOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => onSelectFollowUpAction(option)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-muted text-foreground transition-colors"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <label className="block mt-4 text-sm font-semibold text-foreground">
            Operational note
            <Textarea
              className="mt-2 w-full h-20 rounded-lg border border-input p-3 text-sm bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
              placeholder="Record discrepancy, package condition and agreed follow-up window."
              value={operationalNote}
              onChange={onOperationalNoteChange}
            ></Textarea>
          </label>
        </div>
        <div className="lg:col-span-5 bg-secondary p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border">
          <div>
            <p className="text-sm font-semibold text-secondary-foreground">Confirmation safeguards</p>
            <div className="mt-4 space-y-3 text-sm text-secondary-foreground">
              <p className="flex gap-2 items-center">
                <Icon icon="lucide:check" className="text-primary text-lg" />
                Evidence photos attached
              </p>
              <p className="flex gap-2 items-center">
                <Icon icon="lucide:check" className="text-primary text-lg" />
                Collected weight recorded
              </p>
              <p className="flex gap-2 items-center text-destructive font-medium">
                <Icon icon="lucide:circle-alert" className="text-destructive text-lg" />
                2 packages remain uncollected
              </p>
            </div>
          </div>
          <button
            onClick={onConfirm}
            disabled={isConfirming}
            className="mt-6 min-h-11 w-full rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isConfirming ? (
              <>
                <Icon icon="lucide:loader-2" className="animate-spin" />
                Confirming...
              </>
            ) : (
              'Confirm partial collection'
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

// --- MAIN COMPONENT ---

const PickupDetails: React.FC = () => {
  // State variables
  const [currentTab, setCurrentTab] = useState<string>('pickup');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [authorizedBy, setAuthorizedBy] = useState<string>('Amaka Nwachukwu');
  const [followUpAction, setFollowUpAction] = useState<string>('Schedule remaining cartons');
  const [isFollowUpDropdownOpen, setIsFollowUpDropdownOpen] = useState<boolean>(false);
  const [operationalNote, setOperationalNote] = useState<string>('');
  const [isReportIssueModalOpen, setIsReportIssueModalOpen] = useState<boolean>(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState<boolean>(false);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState<boolean>(false);
  const [isConfirming, setIsConfirming] = useState<boolean>(false);

  // Checklist state
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([
    { id: 1, label: 'Seller identity confirmed', checked: true },
    { id: 2, label: 'Battery orientation checked', checked: true },
    { id: 3, label: 'Six packages photographed', checked: true },
    { id: 4, label: 'Remaining carton count pending', checked: false },
  ]);

  // History state
  const [history, setHistory] = useState([
    { id: 1, title: 'Partial collection recorded', time: '11:52', desc: 'Driver reported missing carton count', type: 'primary' as const },
    { id: 2, title: 'Driver arrived', time: '11:36', desc: 'Michael Eze checked in', type: 'success' as const },
    { id: 3, title: 'Seller readiness confirmed', time: '10:58', desc: 'Amaka Nwachukwu', type: 'primary' as const },
    { id: 4, title: 'Pickup scheduled', time: '09:12', desc: 'Route LAG-LEK-07', type: 'muted' as const },
  ]);

  // Toast notification state
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' | 'info' }>({
    show: false,
    message: '',
    type: 'success',
  });

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  // Event Handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleReportIssue = () => {
    setIsReportIssueModalOpen(true);
  };

  const handleReschedule = () => {
    setIsRescheduleModalOpen(true);
  };

  const handleConfirmCollection = () => {
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      showToast('Collection successfully confirmed and updated!', 'success');
      // Add to history
      const newEvent = {
        id: Date.now(),
        title: 'Collection Confirmed',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        desc: `Authorized by ${authorizedBy}. Action: ${followUpAction}`,
        type: 'success' as const,
      };
      setHistory([newEvent, ...history]);
    }, 1500);
  };

  const handleAuthorizedByChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAuthorizedBy(e.target.value);
  };

  const toggleFollowUpDropdown = () => {
    setIsFollowUpDropdownOpen(!isFollowUpDropdownOpen);
  };

  const handleFollowUpActionSelect = (action: string) => {
    setFollowUpAction(action);
    setIsFollowUpDropdownOpen(false);
    showToast(`Follow-up action updated to: ${action}`, 'info');
  };

  const handleOperationalNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setOperationalNote(e.target.value);
  };

  const handleViewEvidence = () => {
    setIsEvidenceModalOpen(true);
  };

  const handleOperationalAction = (actionName: string) => {
    showToast(`Action triggered: ${actionName}`, 'info');
  };

  const handleToggleChecklistItem = (id: number) => {
    setChecklistItems(
      checklistItems.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleEditChecklist = () => {
    showToast('Checklist edit mode enabled (Simulated)', 'info');
  };

  // Inject custom CSS variables to guarantee theme colors render correctly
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
        --font-sans: Inter,sans-serif;
        --font-heading: Inter,sans-serif;
        --font-mono: JetBrains Mono, monospace;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative font-sans">
      {/* Toast Notification */}
      {toast.show && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-card border border-border p-4 rounded-xl shadow-xl animate-bounce">
          <Icon
            icon={
              toast.type === 'success'
                ? 'lucide:check-circle'
                : toast.type === 'error'
                ? 'lucide:x-circle'
                : 'lucide:info'
            }
            className={`text-2xl ${
              toast.type === 'success'
                ? 'text-tertiary'
                : toast.type === 'error'
                ? 'text-destructive'
                : 'text-primary'
            }`}
          />
          <div>
            <p className="text-sm font-semibold text-foreground">{toast.message}</p>
          </div>
        </NotificationRegion>
      )}

      {/* Modals */}
      {isReportIssueModalOpen && (
        <Modal onClose={() => setIsReportIssueModalOpen(false)} label="Report Issue">
          <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Report Issue</h3>
              <button
                onClick={() => setIsReportIssueModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Please describe the operational issue encountered during this pickup.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">ISSUE TYPE</label>
                <Select className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground">
                  <option>Package Damaged</option>
                  <option>Seller Absent</option>
                  <option>Incorrect Weight/Dimensions</option>
                  <option>Other Operational Discrepancy</option>
                </Select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">DESCRIPTION</label>
                <Textarea
                  className="w-full h-24 rounded-lg border border-input p-3 text-sm bg-background text-foreground resize-none"
                  placeholder="Provide details about the issue..."
                ></Textarea>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setIsReportIssueModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsReportIssueModalOpen(false);
                  showToast('Issue reported successfully', 'success');
                }}
                className="px-4 py-2 rounded-lg bg-destructive text-white text-sm font-semibold hover:bg-destructive/90"
              >
                Submit Report
              </button>
            </div>
          </div>
        </Modal>
      )}

      {isRescheduleModalOpen && (
        <Modal onClose={() => setIsRescheduleModalOpen(false)} label="Reschedule Pickup">
          <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Reschedule Pickup</h3>
              <button
                onClick={() => setIsRescheduleModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Select a new date and time window for this pickup.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">NEW DATE</label>
                <Input
                  type="date"
                  className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">TIME WINDOW</label>
                <Select className="w-full h-11 rounded-lg border border-input px-3 text-sm bg-background text-foreground">
                  <option>Morning (09:00 - 12:00)</option>
                  <option>Afternoon (12:00 - 15:00)</option>
                  <option>Evening (15:00 - 18:00)</option>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setIsRescheduleModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsRescheduleModalOpen(false);
                  showToast('Pickup rescheduled successfully', 'success');
                }}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </Modal>
      )}

      {isEvidenceModalOpen && (
        <Modal onClose={() => setIsEvidenceModalOpen(false)} label="Evidence Photos">
          <div className="bg-card border border-border rounded-xl max-w-2xl w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-heading font-bold text-foreground">Evidence Photos</h3>
              <button
                onClick={() => setIsEvidenceModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-muted border border-border flex flex-col items-center justify-center">
                <Icon icon="lucide:image" className="text-3xl text-muted-foreground mb-2" />
                <span className="text-xs text-muted-foreground">Battery Seal</span>
              </div>
              <div className="aspect-square rounded-lg overflow-hidden bg-muted border border-border flex flex-col items-center justify-center">
                <Icon icon="lucide:image" className="text-3xl text-muted-foreground mb-2" />
                <span className="text-xs text-muted-foreground">Carton Label 1</span>
              </div>
              <div className="aspect-square rounded-lg overflow-hidden bg-muted border border-border flex flex-col items-center justify-center">
                <Icon icon="lucide:image" className="text-3xl text-muted-foreground mb-2" />
                <span className="text-xs text-muted-foreground">Carton Label 2</span>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setIsEvidenceModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header searchQuery={searchQuery} onSearchChange={handleSearchChange} />

          {/* Page Content */}
          <div className="p-7 max-w-[1600px] mx-auto">
            {/* Pickup Header */}
            <PickupHeader
              onReportIssue={handleReportIssue}
              onReschedule={handleReschedule}
              onConfirm={handleConfirmCollection}
              isConfirming={isConfirming}
            />

            {/* Top Grid: Status & Assignment */}
            <section className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-6">
              <div className="lg:col-span-3">
                <CollectionStatusCard collectedCount={6} totalCount={8} />
              </div>
              <div className="lg:col-span-1">
                <AssignmentCard />
              </div>
            </section>

            {/* Middle Grid: Details & Sidebar Actions */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Left Column: Seller, Orders, Checklist */}
              <div className="lg:col-span-2 space-y-5">
                <SellerAddressCard />
                <OrderItemsTable />
                <CollectionChecklist
                  items={checklistItems}
                  onToggle={handleToggleChecklistItem}
                  onEdit={handleEditChecklist}
                />
              </div>

              {/* Right Column: History, Proof, Actions */}
              <aside className="space-y-5">
                <PickupHistory history={history} />
                <ProofOfPickup onViewEvidence={handleViewEvidence} />
                <OperationalActionsProps onAction={handleOperationalAction} />
              </aside>
            </section>

            {/* Bottom Section: Confirmation Drawer */}
            <ConfirmationDrawer
              authorizedBy={authorizedBy}
              onAuthorizedByChange={handleAuthorizedByChange}
              followUpAction={followUpAction}
              isFollowUpDropdownOpen={isFollowUpDropdownOpen}
              onToggleFollowUpDropdown={toggleFollowUpDropdown}
              onSelectFollowUpAction={handleFollowUpActionSelect}
              operationalNote={operationalNote}
              onOperationalNoteChange={handleOperationalNoteChange}
              onConfirm={handleConfirmCollection}
              isConfirming={isConfirming}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default PickupDetails;