import { Modal } from '../components/ui';
import { Input, Badge, Select } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

export interface PricingRule {
  id: string;
  name: string;
  code: string;
  version: string;
  date: string;
  vehicle: string;
  zone: string;
  baseFee: number;
  perKm: number;
  pickup: number;
  weightRate: string; // e.g. "85/kg"
  oversized: number;
  handling: number;
  minimum: number;
  status: 'Draft' | 'Approved' | 'Review' | 'Blocked';
}

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

interface HeaderProps {
  onSimulateClick: () => void;
  onCreateClick: () => void;
}

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedVehicle: string;
  onVehicleChange: (vehicle: string) => void;
  selectedZone: string;
  onZoneChange: (zone: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  vehicles: string[];
  zones: string[];
  statuses: string[];
}

interface TariffTableProps {
  rules: PricingRule[];
  onEditRule?: (rule: PricingRule) => void;
}

interface TariffRowProps {
  rule: PricingRule;
}

interface CreateRuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (rule: Omit<PricingRule, 'id'>) => void;
  zones: string[];
  vehicles: string[];
}

interface SimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  rules: PricingRule[];
}

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 bg-white p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-[#5B35F5] text-white flex items-center justify-center font-sans font-bold text-lg">
          C
        </div>
        <div>
          <p className="font-sans font-bold text-gray-900 tracking-tight">CADNA MART</p>
          <p className="text-xs text-gray-500">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm flex-1">
        <button
          onClick={() => onViewChange('zone-management')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            currentView === 'zone-management'
              ? 'bg-[#F6F2FF] text-[#24134F] font-semibold'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Icon icon="lucide:map" className="w-4 h-4" />
          Zone management
        </button>
        <button
          onClick={() => onViewChange('pricing-rules')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            currentView === 'pricing-rules'
              ? 'bg-[#F6F2FF] text-[#24134F] font-semibold'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Icon icon="lucide:credit-card" className="w-4 h-4" />
          Pricing rules
        </button>
        <button
          onClick={() => onViewChange('quote-simulator')}
          className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
            currentView === 'quote-simulator'
              ? 'bg-[#F6F2FF] text-[#24134F] font-semibold'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Icon icon="lucide:calculator" className="w-4 h-4" />
          Quote simulator
        </button>
      </nav>
      <div className="mt-auto rounded-xl bg-[#FCE7F3] p-4">
        <p className="text-xs font-semibold text-[#24134F]">COMMERCIAL SAFEGUARD</p>
        <p className="mt-1 text-xs text-[#24134F]/80">
          All listed rates are illustrative, unapproved tariffs.
        </p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onSimulateClick, onCreateClick }) => {
  return (
    <header className="h-20 border-b border-gray-200 bg-white px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-500">Configuration / Delivery pricing</p>
        <h1 className="mt-1 text-2xl font-sans font-bold text-gray-900">Pricing Rules</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSimulateClick}
          className="min-h-11 rounded-lg border border-gray-300 px-4 flex items-center gap-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <Icon icon="lucide:calculator" className="w-4 h-4" />
          Simulate quote
        </button>
        <button
          onClick={onCreateClick}
          className="min-h-11 rounded-lg bg-[#5B35F5] text-white px-4 flex items-center gap-2 text-sm font-semibold hover:bg-[#4a2bc7] transition-colors cursor-pointer"
        >
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Create pricing rule
        </button>
      </div>
    </header>
  );
};

const AlertBanner: React.FC = () => {
  return (
    <div className="rounded-xl bg-[#FCE7F3] p-4 flex gap-3 border border-pink-200">
      <Icon icon="lucide:circle-alert" className="text-[#DC2626] text-xl shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-[#24134F]">Illustrative commercial configuration only</p>
        <p className="mt-1 text-sm text-[#24134F]/80">
          Rates, discounts and charges below are sample figures in Nigerian naira. A pricing approver must authorize a version before it can be activated.
        </p>
      </div>
    </div>
  );
};

const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedVehicle,
  onVehicleChange,
  selectedZone,
  onZoneChange,
  selectedStatus,
  onStatusChange,
  vehicles,
  zones,
  statuses,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<'vehicle' | 'zone' | 'status' | null>(null);

  return (
    <div className="mt-6 flex flex-wrap gap-3 items-center">
      <div className="h-11 w-72 rounded-lg border border-gray-300 px-3 flex items-center gap-2 text-sm text-gray-500 bg-white focus-within:border-[#5B35F5] focus-within:ring-1 focus-within:ring-[#5B35F5]">
        <Icon icon="lucide:search" className="w-4 h-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search rule or zone..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-transparent border-none outline-none text-gray-900 placeholder-gray-400"
        />
      </div>

      {/* Vehicle Filter */}
      <div className="relative">
        <button
          onClick={() => setActiveDropdown(activeDropdown === 'vehicle' ? null : 'vehicle')}
          className="h-11 rounded-lg border border-gray-300 px-3 text-sm bg-white flex items-center gap-2 text-gray-700 hover:bg-gray-50"
        >
          <span>Vehicle: {selectedVehicle}</span>
          <Icon icon="lucide:chevron-down" className="w-4 h-4 text-gray-500" />
        </button>
        {activeDropdown === 'vehicle' && (
          <div className="absolute left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1">
            {vehicles.map((v) => (
              <button
                key={v}
                onClick={() => {
                  onVehicleChange(v);
                  setActiveDropdown(null);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                  selectedVehicle === v ? 'font-semibold text-[#5B35F5]' : 'text-gray-700'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Zone Filter */}
      <div className="relative">
        <button
          onClick={() => setActiveDropdown(activeDropdown === 'zone' ? null : 'zone')}
          className="h-11 rounded-lg border border-gray-300 px-3 text-sm bg-white flex items-center gap-2 text-gray-700 hover:bg-gray-50"
        >
          <span>Zone: {selectedZone}</span>
          <Icon icon="lucide:chevron-down" className="w-4 h-4 text-gray-500" />
        </button>
        {activeDropdown === 'zone' && (
          <div className="absolute left-0 mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1">
            {zones.map((z) => (
              <button
                key={z}
                onClick={() => {
                  onZoneChange(z);
                  setActiveDropdown(null);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                  selectedZone === z ? 'font-semibold text-[#5B35F5]' : 'text-gray-700'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Status Filter */}
      <div className="relative">
        <button
          onClick={() => setActiveDropdown(activeDropdown === 'status' ? null : 'status')}
          className="h-11 rounded-lg border border-gray-300 px-3 text-sm bg-white flex items-center gap-2 text-gray-700 hover:bg-gray-50"
        >
          <span>Status: {selectedStatus}</span>
          <Icon icon="lucide:chevron-down" className="w-4 h-4 text-gray-500" />
        </button>
        {activeDropdown === 'status' && (
          <div className="absolute left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => {
                  onStatusChange(s);
                  setActiveDropdown(null);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                  selectedStatus === s ? 'font-semibold text-[#5B35F5]' : 'text-gray-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Clear Filters Button */}
      {(selectedVehicle !== 'All' || selectedZone !== 'All' || selectedStatus !== 'All' || searchQuery !== '') && (
        <button
          onClick={() => {
            onVehicleChange('All');
            onZoneChange('All');
            onStatusChange('All');
            onSearchChange('');
          }}
          className="text-sm text-[#5B35F5] hover:underline font-medium ml-2"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};

const TariffRow: React.FC<TariffRowProps> = ({ rule }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Draft':
        return <Badge className="rounded-full bg-gray-100 text-gray-800 px-2 py-1 text-xs font-semibold">Draft</Badge>;
      case 'Approved':
        return <Badge className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-1 text-xs font-semibold">Approved</Badge>;
      case 'Review':
        return <Badge className="rounded-full bg-amber-100 text-amber-800 px-2 py-1 text-xs font-semibold">Review</Badge>;
      case 'Blocked':
        return <Badge className="rounded-full bg-rose-100 text-rose-800 px-2 py-1 text-xs font-semibold">Blocked</Badge>;
      default:
        return <Badge className="rounded-full bg-gray-100 text-gray-800 px-2 py-1 text-xs font-semibold">{status}</Badge>;
    }
  };

  const formatCurrency = (value: number) => {
    if (value === 0) return '—';
    return `₦${value.toLocaleString()}`;
  };

  return (
    <div className="grid grid-cols-12 gap-3 px-5 py-4 border-b border-gray-100 text-sm items-center hover:bg-gray-50 transition-colors">
      <div className="col-span-2">
        <p className="font-semibold text-gray-900">{rule.name}</p>
        <p className="text-xs text-gray-500">
          {rule.code} · {rule.version} · {rule.date}
        </p>
      </div>
      <span className="text-xs text-gray-700 font-medium">{rule.vehicle}</span>
      <span className="text-xs text-gray-700 font-medium">{rule.zone}</span>
      <span className="text-gray-900 font-medium">{formatCurrency(rule.baseFee)}</span>
      <span className="text-gray-900 font-medium">{formatCurrency(rule.perKm)}</span>
      <span className="text-gray-900 font-medium">{formatCurrency(rule.pickup)}</span>
      <span className="text-gray-900 font-medium">{rule.weightRate}</span>
      <span className="text-gray-900 font-medium">{formatCurrency(rule.oversized)}</span>
      <span className="text-gray-900 font-medium">{formatCurrency(rule.handling)}</span>
      <span className="text-gray-900 font-medium">{formatCurrency(rule.minimum)}</span>
      <div className="flex justify-start">{getStatusBadge(rule.status)}</div>
    </div>
  );
};

const TariffTable: React.FC<TariffTableProps> = ({ rules }) => {
  const pendingCount = rules.filter((r) => r.status === 'Review' || r.status === 'Draft').length;

  return (
    <section className="mt-6 rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">
      <div className="p-5 flex justify-between items-center border-b border-gray-100">
        <div>
          <h2 className="text-lg font-sans font-semibold text-gray-900">Versioned delivery tariffs</h2>
          <p className="text-sm text-gray-500">
            Effective dates are planned only until approval and activation are recorded.
          </p>
        </div>
        <Badge className="rounded-full bg-[#F6F2FF] text-[#24134F] px-3 py-1.5 text-xs font-semibold">
          {rules.length} rules · {pendingCount} pending approval
        </Badge>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[1200px]">
          <div className="grid grid-cols-12 gap-3 bg-gray-50 px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b border-gray-200">
            <span className="col-span-2">RULE / VERSION</span>
            <span>VEHICLE</span>
            <span>ZONE</span>
            <span>BASE FEE</span>
            <span>PER KM</span>
            <span>PICKUP</span>
            <span>WEIGHT</span>
            <span>OVERSIZED</span>
            <span>HANDLING</span>
            <span>MINIMUM</span>
            <span>STATUS</span>
          </div>
          {rules.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              <Icon icon="lucide:folder-open" className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p className="text-base font-medium">No pricing rules found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            rules.map((rule) => <TariffRow key={rule.id} rule={rule} />)
          )}
        </div>
      </div>
    </section>
  );
};

const FeatureCards: React.FC = () => {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="w-10 h-10 rounded-lg bg-[#F6F2FF] flex items-center justify-center text-[#5B35F5] mb-3">
          <Icon icon="lucide:layers" className="text-xl" />
        </div>
        <h2 className="text-lg font-sans font-semibold text-gray-900">Version control</h2>
        <p className="mt-2 text-sm text-gray-500">
          Every tariff has an effective date, draft version, approval state, and audit record.
        </p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="w-10 h-10 rounded-lg bg-[#F6F2FF] flex items-center justify-center text-[#5B35F5] mb-3">
          <Icon icon="lucide:shield" className="text-xl" />
        </div>
        <h2 className="text-lg font-sans font-semibold text-gray-900">Activation safeguard</h2>
        <p className="mt-2 text-sm text-gray-500">
          No rule should set customer charges until commercial approval confirms its release.
        </p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="w-10 h-10 rounded-lg bg-[#F6F2FF] flex items-center justify-center text-[#5B35F5] mb-3">
          <Icon icon="lucide:calculator" className="text-xl" />
        </div>
        <h2 className="text-lg font-sans font-semibold text-gray-900">Test before release</h2>
        <p className="mt-2 text-sm text-gray-500">
          Use the quote simulator to inspect price composition and consolidation assumptions.
        </p>
      </div>
    </div>
  );
};

// --- MODALS ---

const CreateRuleModal: React.FC<CreateRuleModalProps> = ({
  isOpen,
  onClose,
  onSave,
  zones,
  vehicles,
}) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [vehicle, setVehicle] = useState(vehicles[0] || 'Van');
  const [zone, setZone] = useState(zones[0] || 'Lekki & VI');
  const [baseFee, setBaseFee] = useState(0);
  const [perKm, setPerKm] = useState(0);
  const [pickup, setPickup] = useState(0);
  const [weightRate, setWeightRate] = useState('85/kg');
  const [oversized, setOversized] = useState(0);
  const [handling, setHandling] = useState(0);
  const [minimum, setMinimum] = useState(0);
  const [status, setStatus] = useState<'Draft' | 'Approved' | 'Review' | 'Blocked'>('Draft');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSave({
        name,
        code: code || `PR-${zone.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        version: 'v1',
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        vehicle,
        zone,
        baseFee,
        perKm,
        pickup,
        weightRate,
        oversized,
        handling,
        minimum,
        status,
      });
      setIsSubmitting(false);
      onClose();
      // Reset form
      setName('');
      setCode('');
      setBaseFee(0);
      setPerKm(0);
      setPickup(0);
      setWeightRate('85/kg');
      setOversized(0);
      setHandling(0);
      setMinimum(0);
      setStatus('Draft');
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Create Pricing Rule">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-900">Create Pricing Rule</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <Icon icon="lucide:x" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Rule Name</label>
              <Input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Lekki Express Delivery"
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Rule Code (Optional)</label>
              <Input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. PR-LEK-012"
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Vehicle Type</label>
              <Select
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none bg-white"
              >
                {vehicles.filter(v => v !== 'All').map(v => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Zone</label>
              <Select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none bg-white"
              >
                {zones.filter(z => z !== 'All').map(z => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Base Fee (₦)</label>
              <Input
                type="number"
                required
                min="0"
                value={baseFee}
                onChange={(e) => setBaseFee(Number(e.target.value))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Per Km Rate (₦)</label>
              <Input
                type="number"
                required
                min="0"
                value={perKm}
                onChange={(e) => setPerKm(Number(e.target.value))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Pickup Fee (₦)</label>
              <Input
                type="number"
                required
                min="0"
                value={pickup}
                onChange={(e) => setPickup(Number(e.target.value))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Weight Rate</label>
              <Input
                type="text"
                required
                value={weightRate}
                onChange={(e) => setWeightRate(e.target.value)}
                placeholder="e.g. 85/kg"
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Oversized Fee (₦)</label>
              <Input
                type="number"
                min="0"
                value={oversized}
                onChange={(e) => setOversized(Number(e.target.value))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Handling Fee (₦)</label>
              <Input
                type="number"
                min="0"
                value={handling}
                onChange={(e) => setHandling(Number(e.target.value))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Minimum Charge (₦)</label>
              <Input
                type="number"
                required
                min="0"
                value={minimum}
                onChange={(e) => setMinimum(Number(e.target.value))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Status</label>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none bg-white"
              >
                <option value="Draft">Draft</option>
                <option value="Review">Review</option>
                <option value="Approved">Approved</option>
                <option value="Blocked">Blocked</option>
              </Select>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-10 px-4 bg-[#5B35F5] text-white rounded-lg text-sm font-semibold hover:bg-[#4a2bc7] flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Rule'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const SimulatorModal: React.FC<SimulatorModalProps> = ({ isOpen, onClose, rules }) => {
  const [selectedRuleId, setSelectedRuleId] = useState(rules[0]?.id || '');
  const [distance, setDistance] = useState<number>(10);
  const [weight, setWeight] = useState<number>(5);
  const [isOversized, setIsOversized] = useState<boolean>(false);
  const [isHandlingRequired, setIsHandlingRequired] = useState<boolean>(false);
  const [calculation, setCalculation] = useState<{
    baseFee: number;
    distanceFee: number;
    pickupFee: number;
    weightFee: number;
    oversizedFee: number;
    handlingFee: number;
    subtotal: number;
    finalTotal: number;
    isMinApplied: boolean;
  } | null>(null);

  useEffect(() => {
    if (rules.length > 0 && !selectedRuleId) {
      setSelectedRuleId(rules[0].id);
    }
  }, [rules, selectedRuleId]);

  const handleCalculate = () => {
    const rule = rules.find((r) => r.id === selectedRuleId);
    if (!rule) return;

    const baseFee = rule.baseFee;
    const distanceFee = rule.perKm * distance;
    const pickupFee = rule.pickup;

    // Parse weight rate (e.g. "85/kg" -> 85)
    const weightRateNum = parseFloat(rule.weightRate.replace(/[^0-9.]/g, '')) || 0;
    const weightFee = weightRateNum * weight;

    const oversizedFee = isOversized ? rule.oversized : 0;
    const handlingFee = isHandlingRequired ? rule.handling : 0;

    const subtotal = baseFee + distanceFee + pickupFee + weightFee + oversizedFee + handlingFee;
    const isMinApplied = subtotal < rule.minimum;
    const finalTotal = isMinApplied ? rule.minimum : subtotal;

    setCalculation({
      baseFee,
      distanceFee,
      pickupFee,
      weightFee,
      oversizedFee,
      handlingFee,
      subtotal,
      finalTotal,
      isMinApplied,
    });
  };

  useEffect(() => {
    if (isOpen) {
      handleCalculate();
    }
  }, [isOpen, selectedRuleId, distance, weight, isOversized, isHandlingRequired]);

  if (!isOpen) return null;

  const selectedRule = rules.find((r) => r.id === selectedRuleId);

  return (
    <Modal onClose={onClose} label="Delivery Quote Simulator">
      <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:calculator" className="text-[#5B35F5] text-xl" />
            <h2 className="text-xl font-bold text-gray-900">Delivery Quote Simulator</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <Icon icon="lucide:x" className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Inputs */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Simulation Parameters</h3>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Select Tariff Rule</label>
              <Select
                value={selectedRuleId}
                onChange={(e) => setSelectedRuleId(e.target.value)}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none bg-white"
              >
                {rules.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.vehicle} - {r.zone})
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Distance (km)</label>
              <Input
                type="number"
                min="0"
                value={distance}
                onChange={(e) => setDistance(Math.max(0, Number(e.target.value)))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Weight (kg)</label>
              <Input
                type="number"
                min="0"
                value={weight}
                onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))}
                className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm focus:border-[#5B35F5] focus:ring-1 focus:ring-[#5B35F5] outline-none"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <Input
                  type="checkbox"
                  checked={isOversized}
                  onChange={(e) => setIsOversized(e.target.checked)}
                  className="rounded border-gray-300 text-[#5B35F5] focus:ring-[#5B35F5]"
                />
                <span className="text-sm text-gray-700">Oversized Package</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <Input
                  type="checkbox"
                  checked={isHandlingRequired}
                  onChange={(e) => setIsHandlingRequired(e.target.checked)}
                  className="rounded border-gray-300 text-[#5B35F5] focus:ring-[#5B35F5]"
                />
                <span className="text-sm text-gray-700">Special Handling Required</span>
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Price Composition</h3>

              {calculation && selectedRule && (
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Base Fee:</span>
                    <span className="font-medium text-gray-900">₦{calculation.baseFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Distance Fee ({distance} km):</span>
                    <span className="font-medium text-gray-900">₦{calculation.distanceFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Pickup Fee:</span>
                    <span className="font-medium text-gray-900">₦{calculation.pickupFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Weight Fee ({weight} kg):</span>
                    <span className="font-medium text-gray-900">₦{calculation.weightFee.toLocaleString()}</span>
                  </div>
                  {isOversized && (
                    <div className="flex justify-between text-gray-600">
                      <span>Oversized Fee:</span>
                      <span className="font-medium text-gray-900">₦{calculation.oversizedFee.toLocaleString()}</span>
                    </div>
                  )}
                  {isHandlingRequired && (
                    <div className="flex justify-between text-gray-600">
                      <span>Handling Fee:</span>
                      <span className="font-medium text-gray-900">₦{calculation.handlingFee.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="border-t border-gray-200 my-3 pt-3 flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span className="font-medium text-gray-900">₦{calculation.subtotal.toLocaleString()}</span>
                  </div>

                  {calculation.isMinApplied && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs text-amber-800 flex items-start gap-1.5">
                      <Icon icon="lucide:info" className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Subtotal is below the minimum charge of ₦{selectedRule.minimum.toLocaleString()} for this rule. Minimum charge applied.
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {calculation && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Estimated Total</p>
                    <p className="text-3xl font-bold text-[#5B35F5]">₦{calculation.finalTotal.toLocaleString()}</p>
                  </div>
                  <span className="text-xs text-gray-400">Nigerian Naira (NGN)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="h-10 px-5 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors"
          >
            Close Simulator
          </button>
        </div>
      </div>
    </Modal>
  );
};

// --- OTHER VIEWS (PLACEHOLDERS) ---

const ZoneManagementView: React.FC = () => {
  const zones = [
    { name: 'Lekki & VI', coverage: 'Lekki Phase 1, Victoria Island, Ikoyi', activeRules: 3, status: 'Active' },
    { name: 'Ikeja & Mainland', coverage: 'Ikeja, Maryland, Surulere, Yaba', activeRules: 4, status: 'Active' },
    { name: 'Yaba & Surulere', coverage: 'Yaba, Ebute Metta, Surulere', activeRules: 2, status: 'Active' },
    { name: 'Ajah & Ibeju', coverage: 'Ajah, Sangotedo, Ibeju Lekki', activeRules: 1, status: 'Pending' },
  ];

  return (
    <div className="p-7 max-w-[1650px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Zone Management</h1>
          <p className="text-sm text-gray-500">Define and manage geographical delivery zones and coverage areas.</p>
        </div>
        <button className="h-11 rounded-lg bg-[#5B35F5] text-white px-4 flex items-center gap-2 text-sm font-semibold hover:bg-[#4a2bc7] transition-colors">
          <Icon icon="lucide:plus" className="w-4 h-4" />
          Add New Zone
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {zones.map((zone, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{zone.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{zone.coverage}</p>
              </div>
              <Badge className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                zone.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {zone.status}
              </Badge>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
              <span className="text-gray-600">{zone.activeRules} Active Pricing Rules</span>
              <button className="text-[#5B35F5] hover:underline font-semibold flex items-center gap-1">
                Edit Zone <Icon icon="lucide:chevron-right" className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---

const PricingRules: React.FC = () => {
  // State variables
  const [currentView, setCurrentView] = useState<string>('pricing-rules');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState<string>('All');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState<boolean>(false);

  // Initial pricing rules list
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([
    {
      id: '1',
      name: 'Lekki van scheduled',
      code: 'PR-LEK-011',
      version: 'v3',
      date: '01 Dec 2025',
      vehicle: 'Van',
      zone: 'Lekki & VI',
      baseFee: 4500,
      perKm: 220,
      pickup: 800,
      weightRate: '85/kg',
      oversized: 2000,
      handling: 1250,
      minimum: 5000,
      status: 'Draft',
    },
    {
      id: '2',
      name: 'Mainland motorcycle express',
      code: 'PR-MAI-007',
      version: 'v5',
      date: '20 Nov 2025',
      vehicle: 'Motorcycle',
      zone: 'Ikeja & Mainland',
      baseFee: 2100,
      perKm: 140,
      pickup: 500,
      weightRate: '60/kg',
      oversized: 0,
      handling: 450,
      minimum: 2500,
      status: 'Approved',
    },
    {
      id: '3',
      name: 'Yaba consolidated van',
      code: 'PR-YAB-014',
      version: 'v2',
      date: '01 Dec 2025',
      vehicle: 'Van',
      zone: 'Yaba & Surulere',
      baseFee: 3800,
      perKm: 190,
      pickup: 700,
      weightRate: '75/kg',
      oversized: 1800,
      handling: 950,
      minimum: 4200,
      status: 'Review',
    },
    {
      id: '4',
      name: 'Ajah scheduled delivery',
      code: 'PR-AJAH-004',
      version: 'v2',
      date: 'proposed',
      vehicle: 'Car',
      zone: 'Ajah & Ibeju',
      baseFee: 5000,
      perKm: 240,
      pickup: 900,
      weightRate: '95/kg',
      oversized: 2500,
      handling: 1500,
      minimum: 5800,
      status: 'Blocked',
    },
  ]);

  // Filter options derived from data
  const vehicles = ['All', 'Van', 'Motorcycle', 'Car'];
  const zones = ['All', 'Lekki & VI', 'Ikeja & Mainland', 'Yaba & Surulere', 'Ajah & Ibeju'];
  const statuses = ['All', 'Draft', 'Approved', 'Review', 'Blocked'];

  // Event Handlers
  const handleViewChange = (view: string) => {
    if (view === 'quote-simulator') {
      setIsSimulatorModalOpen(true);
    } else {
      setCurrentView(view);
    }
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleVehicleFilterChange = (vehicle: string) => {
    setSelectedVehicleFilter(vehicle);
  };

  const handleZoneFilterChange = (zone: string) => {
    setSelectedZoneFilter(zone);
  };

  const handleStatusFilterChange = (status: string) => {
    setSelectedStatusFilter(status);
  };

  const handleCreateRuleClick = () => {
    setIsCreateModalOpen(true);
  };

  const handleSimulateQuoteClick = () => {
    setIsSimulatorModalOpen(true);
  };

  const handleSaveNewRule = (newRuleData: Omit<PricingRule, 'id'>) => {
    const newRule: PricingRule = {
      ...newRuleData,
      id: String(pricingRules.length + 1),
    };
    setPricingRules([newRule, ...pricingRules]);
  };

  // Filtered rules
  const filteredRules = pricingRules.filter((rule) => {
    const matchesSearch =
      rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.zone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesVehicle = selectedVehicleFilter === 'All' || rule.vehicle === selectedVehicleFilter;
    const matchesZone = selectedZoneFilter === 'All' || rule.zone === selectedZoneFilter;
    const matchesStatus = selectedStatusFilter === 'All' || rule.status === selectedStatusFilter;

    return matchesSearch && matchesVehicle && matchesZone && matchesStatus;
  });

  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col relative font-sans">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar currentView={currentView} onViewChange={handleViewChange} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-h-screen">
          {currentView === 'pricing-rules' && (
            <>
              {/* Header */}
              <Header
                onSimulateClick={handleSimulateQuoteClick}
                onCreateClick={handleCreateRuleClick}
              />

              {/* Page Content */}
              <div className="p-7 max-w-[1650px] flex-1">
                {/* Alert Banner */}
                <AlertBanner />

                {/* Filter Bar */}
                <FilterBar
                  searchQuery={searchQuery}
                  onSearchChange={handleSearchChange}
                  selectedVehicle={selectedVehicleFilter}
                  onVehicleChange={handleVehicleFilterChange}
                  selectedZone={selectedZoneFilter}
                  onZoneChange={handleZoneFilterChange}
                  selectedStatus={selectedStatusFilter}
                  onStatusChange={handleStatusFilterChange}
                  vehicles={vehicles}
                  zones={zones}
                  statuses={statuses}
                />

                {/* Tariff Table */}
                <TariffTable rules={filteredRules} />

                {/* Feature Cards */}
                <FeatureCards />
              </div>
            </>
          )}

          {currentView === 'zone-management' && <ZoneManagementView />}
        </main>
      </div>

      {/* Create Pricing Rule Modal */}
      <CreateRuleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSave={handleSaveNewRule}
        zones={zones}
        vehicles={vehicles}
      />

      {/* Quote Simulator Modal */}
      <SimulatorModal
        isOpen={isSimulatorModalOpen}
        onClose={() => setIsSimulatorModalOpen(false)}
        rules={pricingRules}
      />
    </div>
  );
};

export default PricingRules;