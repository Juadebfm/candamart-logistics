import { Modal, NotificationRegion } from '../components/ui';
import { Input, Badge } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface AuditTrailEntry {
  time: string;
  title: string;
  desc: string;
}

interface Case {
  id: string;
  productName: string;
  type: 'missing' | 'conflicts' | 'heavy' | 'oversized' | 'seller_corrections';
  issueLabel: string;
  submittedValues: string;
  systemReference: string;
  risk: string;
  riskLevel: 'high' | 'medium' | 'low';
  source: string;
  submittedAt: string;
  assignee: string;
  status: 'Awaiting review' | 'Approved' | 'Rejected' | 'Measurement Requested';
  category: string;
  vehicleMake: string;
  priority: 'High' | 'Medium' | 'Low';
  auditTrail: AuditTrailEntry[];
}

interface Filters {
  priority: string | null;
  category: string | null;
  vehicleMake: string | null;
  reviewer: string | null;
}

interface SidebarProps {
  dueTodayCount: number;
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenAssignModal: () => void;
}

interface StatsOverviewProps {
  cases: Case[];
}

interface QueueFiltersProps {
  filters: Filters;
  onFilterChange: (key: keyof Filters, value: string | null) => void;
  onResetFilters: () => void;
}

interface QueueTableProps {
  cases: Case[];
  selectedCaseId: string;
  onSelectCase: (id: string) => void;
  onRequestMeasure: (id: string) => void;
}

interface CaseDetailPanelProps {
  selectedCase: Case | undefined;
  onApprove: () => void;
  onReject: () => void;
  onRequestMeasure: () => void;
  isActionLoading: boolean;
}

interface DecisionSafeguardProps {
  onViewHistory: () => void;
}

interface AssignReviewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (reviewer: string) => void;
  reviewers: string[];
}

// ==========================================
// MOCK DATA SEED
// ==========================================

const INITIAL_CASES: Case[] = [
  {
    id: 'WV-0492',
    productName: '75Ah maintenance-free battery',
    type: 'seller_corrections',
    issueLabel: 'Seller correction',
    submittedValues: 'Seller: 14.2 kg',
    systemReference: 'Estimate: 20.1 kg',
    risk: 'Heavy / conflict',
    riskLevel: 'high',
    source: 'Seller declared',
    submittedAt: 'Today, 09:18',
    assignee: 'Unassigned',
    status: 'Awaiting review',
    category: 'Batteries',
    vehicleMake: 'Toyota',
    priority: 'High',
    auditTrail: [
      {
        time: '09:18',
        title: 'Seller submitted a correction',
        desc: 'Ikeja Auto Electricals changed packed weight from 20.1 kg to 14.2 kg.'
      },
      {
        time: '09:19',
        title: 'System flagged a variance',
        desc: 'Difference exceeds the 15% review threshold; physical evidence not attached.'
      }
    ]
  },
  {
    id: 'WV-0488',
    productName: 'Toyota Hilux front bumper',
    type: 'oversized',
    issueLabel: 'Unverified oversized',
    submittedValues: 'Net: not supplied',
    systemReference: 'Estimate: 14.8 kg / 88.7 kg vol.',
    risk: 'Oversized',
    riskLevel: 'high',
    source: 'System estimated',
    submittedAt: 'Yesterday, 16:45',
    assignee: 'J. Adewale',
    status: 'Awaiting review',
    category: 'Body Parts',
    vehicleMake: 'Toyota',
    priority: 'Medium',
    auditTrail: [
      {
        time: '16:45',
        title: 'System flagged oversized dimensions',
        desc: 'Volumetric weight calculated at 88.7 kg exceeds standard handling limits.'
      }
    ]
  },
  {
    id: 'WV-0482',
    productName: 'Honda Accord alternator',
    type: 'conflicts',
    issueLabel: 'Measurement conflict',
    submittedValues: 'Hub: 6.2 kg',
    systemReference: 'Manufacturer: 5.4 kg',
    risk: 'Variance 14.8%',
    riskLevel: 'medium',
    source: 'Manufacturer / physical',
    submittedAt: 'Yesterday, 12:22',
    assignee: 'Chiamaka O.',
    status: 'Awaiting review',
    category: 'Electrical',
    vehicleMake: 'Honda',
    priority: 'Medium',
    auditTrail: [
      {
        time: '12:22',
        title: 'Hub measurement recorded',
        desc: 'Lagos Central Hub weighed item at 6.2 kg. Manufacturer spec sheet states 5.4 kg.'
      }
    ]
  },
  {
    id: 'WV-0479',
    productName: 'Toyota 2KD diesel engine assembly',
    type: 'heavy',
    issueLabel: 'Heavy item',
    submittedValues: 'Declared: 182 kg',
    systemReference: 'Comparable range: 170–195 kg',
    risk: 'Heavy item',
    riskLevel: 'high',
    source: 'Seller declared',
    submittedAt: '18 Nov, 14:06',
    assignee: 'Unassigned',
    status: 'Awaiting review',
    category: 'Engines',
    vehicleMake: 'Toyota',
    priority: 'High',
    auditTrail: [
      {
        time: '14:06',
        title: 'Heavy item flagged',
        desc: 'Declared weight of 182 kg requires specialized team handling verification.'
      }
    ]
  },
  {
    id: 'WV-0475',
    productName: 'Mercedes-Benz Brake Pad Set',
    type: 'missing',
    issueLabel: 'Missing dimensions',
    submittedValues: 'Net: not supplied',
    systemReference: 'Estimate: 2.1 kg',
    risk: 'Missing weights',
    riskLevel: 'low',
    source: 'System estimated',
    submittedAt: '17 Nov, 10:30',
    assignee: 'Chiamaka O.',
    status: 'Awaiting review',
    category: 'Brakes',
    vehicleMake: 'Mercedes-Benz',
    priority: 'Low',
    auditTrail: [
      {
        time: '10:30',
        title: 'Missing weight flagged',
        desc: 'No physical or manufacturer weight supplied. System fallback applied.'
      }
    ]
  }
];

const REVIEWERS = ['J. Adewale', 'Chiamaka O.', 'Tunde R.', 'Sarah K.'];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar: React.FC<SidebarProps> = ({ dueTodayCount }) => {
  return (
    <aside className="w-72 shrink-0 border-r border-border bg-card p-4 flex flex-col">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>

      <nav className="space-y-6 text-sm">
        <div>
          <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">OPERATIONS</p>
          <button className="w-full min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:bg-secondary/50 rounded-lg transition-colors text-left">
            <Icon icon="lucide:layout-dashboard" className="text-lg" />
            Overview
          </button>
        </div>
        <div>
          <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">RESOURCES</p>
          <button className="w-full min-h-10 px-3 flex items-center gap-3 text-muted-foreground hover:bg-secondary/50 rounded-lg transition-colors text-left">
            <Icon icon="lucide:scale" className="text-lg" />
            Weight &amp; Dimensions
          </button>
          <button className="w-full min-h-11 rounded-lg bg-secondary text-secondary-foreground px-3 flex items-center gap-3 font-semibold text-left">
            <Icon icon="lucide:clipboard-check" className="text-lg" />
            Verification Queue
          </button>
        </div>
      </nav>

      <div className="mt-auto rounded-xl bg-accent p-4">
        <p className="text-xs font-semibold text-accent-foreground">REVIEW SLA</p>
        <p className="mt-1 font-heading text-lg font-bold text-accent-foreground">
          {dueTodayCount} items due today
        </p>
        <p className="mt-1 text-xs text-accent-foreground/80">
          Prioritize heavy and oversized items.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onOpenAssignModal }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-8 flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        Resources <span className="px-2">/</span>
        <span className="text-foreground font-medium">Weight Verification Queue</span>
      </p>
      <div className="flex items-center gap-3">
        <div className="h-11 w-80 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="text-lg shrink-0" />
          <Input
            type="text"
            placeholder="Search part, seller or review ID..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="text-sm bg-transparent border-none outline-none w-full text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button
          onClick={onOpenAssignModal}
          className="h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Icon icon="lucide:user-plus" className="text-lg" />
          Assign reviewer
        </button>
      </div>
    </header>
  );
};

const StatsOverview: React.FC<StatsOverviewProps> = ({ cases }) => {
  const openReviews = cases.filter((c) => c.status === 'Awaiting review').length;
  const missingWeights = cases.filter((c) => c.type === 'missing' && c.status === 'Awaiting review').length;
  const conflicts = cases.filter((c) => c.type === 'conflicts' && c.status === 'Awaiting review').length;
  const heavyOversized = cases.filter(
    (c) => (c.type === 'heavy' || c.type === 'oversized') && c.status === 'Awaiting review'
  ).length;

  return (
    <section className="grid grid-cols-4 gap-4 mb-6">
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs font-semibold text-muted-foreground">OPEN REVIEWS</p>
        <p className="mt-2 text-2xl font-heading font-bold text-foreground">{openReviews}</p>
        <p className="mt-1 text-xs text-primary font-semibold">Active in queue</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs font-semibold text-muted-foreground">MISSING WEIGHTS</p>
        <p className="mt-2 text-2xl font-heading font-bold text-foreground">{missingWeights}</p>
        <p className="mt-1 text-xs text-destructive font-semibold">Requires fallback check</p>
      </div>
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="text-xs font-semibold text-muted-foreground">CONFLICTS</p>
        <p className="mt-2 text-2xl font-heading font-bold text-foreground">{conflicts}</p>
        <p className="mt-1 text-xs text-destructive font-semibold">Variance above 15%</p>
      </div>
      <div className="rounded-xl bg-secondary p-4 shadow-sm">
        <p className="text-xs font-semibold text-secondary-foreground">HEAVY / OVERSIZED</p>
        <p className="mt-2 text-2xl font-heading font-bold text-secondary-foreground">{heavyOversized}</p>
        <p className="mt-1 text-xs text-secondary-foreground/80">Requires handling review</p>
      </div>
    </section>
  );
};

const QueueFilters: React.FC<QueueFiltersProps> = ({ filters, onFilterChange, onResetFilters }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const handleSelect = (key: keyof Filters, value: string | null) => {
    onFilterChange(key, value);
    setActiveDropdown(null);
  };

  return (
    <div className="p-5 border-b border-border flex flex-wrap gap-3 items-center bg-card">
      {/* Priority Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('priority')}
          className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 bg-background hover:bg-muted/50 transition-colors text-foreground"
        >
          Priority: {filters.priority || 'All'}
          <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
        </button>
        {activeDropdown === 'priority' && (
          <div className="absolute left-0 mt-1 w-40 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
            <button onClick={() => handleSelect('priority', null)} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">All</button>
            <button onClick={() => handleSelect('priority', 'High')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">High</button>
            <button onClick={() => handleSelect('priority', 'Medium')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Medium</button>
            <button onClick={() => handleSelect('priority', 'Low')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Low</button>
          </div>
        )}
      </div>

      {/* Category Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('category')}
          className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 bg-background hover:bg-muted/50 transition-colors text-foreground"
        >
          Category: {filters.category || 'All'}
          <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
        </button>
        {activeDropdown === 'category' && (
          <div className="absolute left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
            <button onClick={() => handleSelect('category', null)} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">All</button>
            <button onClick={() => handleSelect('category', 'Batteries')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Batteries</button>
            <button onClick={() => handleSelect('category', 'Body Parts')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Body Parts</button>
            <button onClick={() => handleSelect('category', 'Electrical')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Electrical</button>
            <button onClick={() => handleSelect('category', 'Engines')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Engines</button>
          </div>
        )}
      </div>

      {/* Vehicle Make Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('vehicleMake')}
          className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 bg-background hover:bg-muted/50 transition-colors text-foreground"
        >
          Vehicle: {filters.vehicleMake || 'All'}
          <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
        </button>
        {activeDropdown === 'vehicleMake' && (
          <div className="absolute left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
            <button onClick={() => handleSelect('vehicleMake', null)} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">All</button>
            <button onClick={() => handleSelect('vehicleMake', 'Toyota')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Toyota</button>
            <button onClick={() => handleSelect('vehicleMake', 'Honda')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Honda</button>
            <button onClick={() => handleSelect('vehicleMake', 'Mercedes-Benz')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Mercedes-Benz</button>
          </div>
        )}
      </div>

      {/* Reviewer Filter */}
      <div className="relative">
        <button
          onClick={() => toggleDropdown('reviewer')}
          className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 bg-background hover:bg-muted/50 transition-colors text-foreground"
        >
          Reviewer: {filters.reviewer || 'All'}
          <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
        </button>
        {activeDropdown === 'reviewer' && (
          <div className="absolute left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
            <button onClick={() => handleSelect('reviewer', null)} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">All</button>
            {REVIEWERS.map((rev) => (
              <button
                key={rev}
                onClick={() => handleSelect('reviewer', rev)}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground"
              >
                {rev}
              </button>
            ))}
            <button onClick={() => handleSelect('reviewer', 'Unassigned')} className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Unassigned</button>
          </div>
        )}
      </div>

      {/* Reset Filters */}
      {(filters.priority || filters.category || filters.vehicleMake || filters.reviewer) && (
        <button
          onClick={onResetFilters}
          className="h-11 px-3 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors flex items-center gap-1"
        >
          <Icon icon="lucide:x" />
          Clear filters
        </button>
      )}

      <button className="ml-auto h-11 px-3 rounded-lg bg-muted text-muted-foreground text-sm hover:bg-muted/80 transition-colors flex items-center gap-2">
        <Icon icon="lucide:sliders-horizontal" />
        More filters
      </button>
    </div>
  );
};

const QueueTable: React.FC<QueueTableProps> = ({
  cases,
  selectedCaseId,
  onSelectCase,
  onRequestMeasure
}) => {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1000px]">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground border-b border-border">
          <span className="col-span-3">PRODUCT / CASE</span>
          <span className="col-span-2">ISSUE</span>
          <span className="col-span-2">SUBMITTED VALUES</span>
          <span className="col-span-2">SYSTEM REFERENCE</span>
          <span>RISK</span>
          <span>ASSIGNEE</span>
          <span className="text-right">ACTIONS</span>
        </div>

        {/* Table Body */}
        {cases.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No cases match the selected filters.
          </div>
        ) : (
          cases.map((item) => {
            const isSelected = item.id === selectedCaseId;
            return (
              <div
                key={item.id}
                onClick={() => onSelectCase(item.id)}
                className={`grid grid-cols-12 gap-3 items-center px-5 py-4 text-xs border-b border-border cursor-pointer transition-colors ${
                  isSelected ? 'bg-secondary/40 border-l-4 border-l-primary' : 'hover:bg-muted/30'
                }`}
              >
                <div className="col-span-3">
                  <p className="font-semibold text-foreground text-sm">{item.productName}</p>
                  <p className="mt-1 text-muted-foreground flex items-center gap-1.5">
                    <span>{item.id}</span>
                    <span>•</span>
                    <span className="capitalize">{item.priority} Priority</span>
                  </p>
                </div>

                <div className="col-span-2">
                  <Badge className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                    {item.issueLabel}
                  </Badge>
                </div>

                <div className="col-span-2 text-foreground font-medium">
                  {item.submittedValues}
                </div>

                <div className="col-span-2 text-muted-foreground">
                  {item.systemReference}
                </div>

                <div>
                  <span
                    className={`font-semibold ${
                      item.riskLevel === 'high'
                        ? 'text-destructive'
                        : item.riskLevel === 'medium'
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {item.risk}
                  </span>
                </div>

                <div className="text-foreground">
                  {item.assignee}
                </div>

                <div className="text-right flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                  {item.status === 'Awaiting review' ? (
                    <button
                      onClick={() => onSelectCase(item.id)}
                      className="h-9 px-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Review
                    </button>
                  ) : (
                    <Badge className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      {item.status}
                    </Badge>
                  )}
                  <button
                    onClick={() => onRequestMeasure(item.id)}
                    className="h-9 w-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors text-foreground"
                    title="Request physical measurement"
                  >
                    <Icon icon="lucide:scale" className="text-sm" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

const CaseDetailPanel: React.FC<CaseDetailPanelProps> = ({
  selectedCase,
  onApprove,
  onReject,
  onRequestMeasure,
  isActionLoading
}) => {
  if (!selectedCase) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 flex flex-col items-center justify-center text-center min-h-[250px]">
        <Icon icon="lucide:clipboard-list" className="text-4xl text-muted-foreground mb-2" />
        <p className="text-sm font-semibold text-foreground">No case selected</p>
        <p className="text-xs text-muted-foreground mt-1">Select a row from the queue above to view details and take action.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Case {selectedCase.id} · {selectedCase.productName}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Audit trail is retained for every acceptance, rejection or override.
          </p>
        </div>
        <Badge className="rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold">
          {selectedCase.status}
        </Badge>
      </div>

      {/* Audit Trail */}
      <div className="mt-5 space-y-4 text-sm">
        {selectedCase.auditTrail.map((entry, idx) => (
          <div key={idx} className="flex gap-3">
            <span className="h-2.5 w-2.5 mt-1.5 rounded-full bg-primary shrink-0" />
            <div>
              <p className="font-semibold text-foreground">{entry.title}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {entry.time} · {entry.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      {selectedCase.status === 'Awaiting review' && (
        <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-3">
          <button
            onClick={onApprove}
            disabled={isActionLoading}
            className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {isActionLoading && <Icon icon="lucide:loader-2" className="animate-spin" />}
            Approve correction
          </button>
          <button
            onClick={onReject}
            disabled={isActionLoading}
            className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground disabled:opacity-50"
          >
            Reject
          </button>
          <button
            onClick={onRequestMeasure}
            disabled={isActionLoading}
            className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground disabled:opacity-50"
          >
            Request measurement
          </button>
        </div>
      )}
    </div>
  );
};

const DecisionSafeguard: React.FC<DecisionSafeguardProps> = ({ onViewHistory }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h2 className="text-lg font-heading font-semibold text-foreground">Decision safeguard</h2>
        <div className="mt-4 rounded-lg bg-secondary p-4">
          <Icon icon="lucide:shield-check" className="text-primary text-xl" />
          <p className="mt-3 text-sm font-semibold text-secondary-foreground">Approval requires rationale</p>
          <p className="mt-1 text-xs text-muted-foreground">
            The selected value, source evidence, reviewer and time are written to the audit history.
          </p>
        </div>
      </div>
      <button
        onClick={onViewHistory}
        className="mt-4 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground"
      >
        View full audit history
      </button>
    </div>
  );
};

const AssignReviewerModal: React.FC<AssignReviewerModalProps> = ({
  isOpen,
  onClose,
  onAssign,
  reviewers
}) => {
  const [selectedReviewer, setSelectedReviewer] = useState(reviewers[0]);

  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Assign Reviewer">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Assign Reviewer</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Select a team member to assign to the currently selected case.
        </p>
        <div className="space-y-2 mb-6">
          {reviewers.map((rev) => (
            <label
              key={rev}
              className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedReviewer === rev
                  ? 'border-primary bg-secondary/30'
                  : 'border-border hover:bg-muted/50'
              }`}
            >
              <span className="text-sm font-medium text-foreground">{rev}</span>
              <Input
                type="radio"
                name="reviewer"
                value={rev}
                checked={selectedReviewer === rev}
                onChange={() => setSelectedReviewer(rev)}
                className="text-primary focus:ring-primary"
              />
            </label>
          ))}
        </div>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onAssign(selectedReviewer)}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Assign Case
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const WeightVerificationQueue: React.FC = () => {
  // State Variables
  const [cases, setCases] = useState<Case[]>(INITIAL_CASES);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('WV-0492');
  const [filters, setFilters] = useState<Filters>({
    priority: null,
    category: null,
    vehicleMake: null,
    reviewer: null
  });
  const [isAssignReviewerModalOpen, setIsAssignReviewerModalOpen] = useState<boolean>(false);
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Event Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelectCase = (id: string) => {
    setSelectedCaseId(id);
  };

  const handleFilterChange = (key: keyof Filters, value: string | null) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      priority: null,
      category: null,
      vehicleMake: null,
      reviewer: null
    });
  };

  const handleApproveCorrection = () => {
    setIsActionLoading(true);
    setTimeout(() => {
      setCases((prevCases) =>
        prevCases.map((c) => {
          if (c.id === selectedCaseId) {
            return {
              ...c,
              status: 'Approved',
              auditTrail: [
                {
                  time: 'Just now',
                  title: 'Correction Approved',
                  desc: 'Reviewer approved the seller correction. System catalog updated.'
                },
                ...c.auditTrail
              ]
            };
          }
          return c;
        })
      );
      setIsActionLoading(false);
      setToast({ message: `Case ${selectedCaseId} approved successfully.`, type: 'success' });
    }, 1200);
  };

  const handleRejectCorrection = () => {
    setIsActionLoading(true);
    setTimeout(() => {
      setCases((prevCases) =>
        prevCases.map((c) => {
          if (c.id === selectedCaseId) {
            return {
              ...c,
              status: 'Rejected',
              auditTrail: [
                {
                  time: 'Just now',
                  title: 'Correction Rejected',
                  desc: 'Reviewer rejected the proposed correction. Reverted to system estimate.'
                },
                ...c.auditTrail
              ]
            };
          }
          return c;
        })
      );
      setIsActionLoading(false);
      setToast({ message: `Case ${selectedCaseId} rejected.`, type: 'info' });
    }, 1200);
  };

  const handleRequestMeasurement = (id?: string) => {
    const targetId = id || selectedCaseId;
    setIsActionLoading(true);
    setTimeout(() => {
      setCases((prevCases) =>
        prevCases.map((c) => {
          if (c.id === targetId) {
            return {
              ...c,
              status: 'Measurement Requested',
              auditTrail: [
                {
                  time: 'Just now',
                  title: 'Physical Measurement Requested',
                  desc: 'Dispatched physical measurement task to Lagos Central Hub.'
                },
                ...c.auditTrail
              ]
            };
          }
          return c;
        })
      );
      setIsActionLoading(false);
      setToast({ message: `Measurement requested for ${targetId}.`, type: 'success' });
    }, 1200);
  };

  const handleExportCases = () => {
    setToast({ message: 'Exporting queue data to CSV...', type: 'info' });
    setTimeout(() => {
      const headers = 'ID,Product,Type,Status,Priority,Assignee\n';
      const rows = cases
        .map((c) => `${c.id},"${c.productName}",${c.type},${c.status},${c.priority},${c.assignee}`)
        .join('\n');
      const blob = new Blob([headers + rows], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('href', url);
      a.setAttribute('download', `weight_verification_queue_${new Date().toISOString().split('T')[0]}.csv`);
      a.click();
    }, 1000);
  };

  const handleOpenAssignModal = () => {
    setIsAssignReviewerModalOpen(true);
  };

  const handleAssignReviewer = (reviewer: string) => {
    setCases((prevCases) =>
      prevCases.map((c) => {
        if (c.id === selectedCaseId) {
          return {
            ...c,
            assignee: reviewer,
            auditTrail: [
              {
                time: 'Just now',
                title: 'Reviewer Assigned',
                desc: `Case assigned to ${reviewer} for verification.`
              },
              ...c.auditTrail
            ]
          };
        }
        return c;
      })
    );
    setIsAssignReviewerModalOpen(false);
    setToast({ message: `Assigned ${selectedCaseId} to ${reviewer}.`, type: 'success' });
  };

  // Filter Logic
  const filteredCases = cases.filter((item) => {
    // Tab Filter
    if (activeTab !== 'all') {
      if (activeTab === 'seller_corrections' && item.type !== 'seller_corrections') return false;
      if (activeTab === 'missing' && item.type !== 'missing') return false;
      if (activeTab === 'conflicts' && item.type !== 'conflicts') return false;
      if (activeTab === 'heavy' && item.type !== 'heavy') return false;
      if (activeTab === 'oversized' && item.type !== 'oversized') return false;
    }

    // Search Query Filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        item.productName.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.assignee.toLowerCase().includes(query) ||
        item.source.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    // Dropdown Filters
    if (filters.priority && item.priority !== filters.priority) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (filters.vehicleMake && item.vehicleMake !== filters.vehicleMake) return false;
    if (filters.reviewer) {
      if (filters.reviewer === 'Unassigned' && item.assignee !== 'Unassigned') return false;
      if (filters.reviewer !== 'Unassigned' && item.assignee !== filters.reviewer) return false;
    }

    return true;
  });

  const selectedCase = cases.find((c) => c.id === selectedCaseId);
  const dueTodayCount = cases.filter((c) => c.status === 'Awaiting review').length;

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Toast Notification */}
      {toast && (
        <NotificationRegion className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-card border border-border px-4 py-3 rounded-xl shadow-theme animate-bounce">
          <Icon
            icon={toast.type === 'success' ? 'lucide:check-circle' : 'lucide:info'}
            className={`text-xl ${toast.type === 'success' ? 'text-emerald-500' : 'text-primary'}`}
          />
          <span className="text-sm font-medium text-foreground">{toast.message}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar dueTodayCount={dueTodayCount} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onOpenAssignModal={handleOpenAssignModal}
          />

          <div className="p-8 max-w-[1440px] mx-auto">
            {/* Title & Actions */}
            <div className="flex justify-between items-end mb-7">
              <div>
                <p className="text-sm font-semibold text-primary">DATA QUALITY CONTROL</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-foreground">Weight Verification Queue</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Triage uncertain illustrative measurements before they influence delivery pricing, capacity or handling plans.
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleExportCases}
                  className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground flex items-center gap-2"
                >
                  <Icon icon="lucide:download" />
                  Export cases
                </button>
                <button className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors text-foreground flex items-center gap-2">
                  <Icon icon="lucide:book-open" />
                  Catalogue
                </button>
              </div>
            </div>

            {/* Stats Overview */}
            <StatsOverview cases={cases} />

            {/* Queue Table Section */}
            <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm mb-6">
              {/* Tabs */}
              <div className="px-6 pt-5 border-b border-border flex gap-6 text-sm overflow-x-auto">
                {[
                  { id: 'all', label: 'All reviews', count: cases.length },
                  { id: 'missing', label: 'Missing weights', count: cases.filter((c) => c.type === 'missing').length },
                  { id: 'conflicts', label: 'Conflicts', count: cases.filter((c) => c.type === 'conflicts').length },
                  { id: 'heavy', label: 'Heavy', count: cases.filter((c) => c.type === 'heavy').length },
                  { id: 'oversized', label: 'Oversized', count: cases.filter((c) => c.type === 'oversized').length },
                  { id: 'seller_corrections', label: 'Seller corrections', count: cases.filter((c) => c.type === 'seller_corrections').length }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`pb-4 border-b-2 transition-all font-medium flex items-center gap-2 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-primary text-primary font-semibold'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab.label}
                    <Badge className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                      {tab.count}
                    </Badge>
                  </button>
                ))}
              </div>

              {/* Filters */}
              <QueueFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
              />

              {/* Table */}
              <QueueTable
                cases={filteredCases}
                selectedCaseId={selectedCaseId}
                onSelectCase={handleSelectCase}
                onRequestMeasure={handleRequestMeasurement}
              />
            </section>

            {/* Detail Panel & Safeguard */}
            <section className="grid grid-cols-3 gap-5">
              <div className="col-span-2">
                <CaseDetailPanel
                  selectedCase={selectedCase}
                  onApprove={handleApproveCorrection}
                  onReject={handleRejectCorrection}
                  onRequestMeasure={() => handleRequestMeasurement()}
                  isActionLoading={isActionLoading}
                />
              </div>
              <div>
                <DecisionSafeguard
                  onViewHistory={() =>
                    setToast({ message: 'Opening full audit history logs...', type: 'info' })
                  }
                />
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Assign Reviewer Modal */}
      <AssignReviewerModal
        isOpen={isAssignReviewerModalOpen}
        onClose={() => setIsAssignReviewerModalOpen(false)}
        onAssign={handleAssignReviewer}
        reviewers={REVIEWERS}
      />
    </div>
  );
};

export default WeightVerificationQueue;