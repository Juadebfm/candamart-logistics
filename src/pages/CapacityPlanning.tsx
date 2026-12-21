import { Modal } from '../components/ui';
import { Badge, Input, Select } from '../components/ui';
import React, { useState, useCallback } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Package {
  id: string;
  name: string;
  dimensions: string;
  weight: number; // in kg
  volume: number; // in m³
  status: 'Fits' | 'Review opening';
  handling: 'Secured load' | 'Oversized' | 'Upright only' | 'Fragile packed';
  source: string;
}

interface Warning {
  id: number;
  text: string;
  type: 'danger' | 'info' | 'warning';
  icon: string;
}

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'error';
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

// Toast Notification Component
const Toast: React.FC<{ messages: ToastMessage[]; onClose: (id: string) => void }> = ({ messages, onClose }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`p-4 rounded-xl shadow-lg flex items-center gap-3 border text-sm animate-slide-in ${
            msg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : msg.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-blue-50 border-blue-200 text-blue-800'
          }`}
        >
          <Icon
            icon={
              msg.type === 'success'
                ? 'lucide:check-circle'
                : msg.type === 'error'
                ? 'lucide:alert-circle'
                : 'lucide:info'
            }
            className="w-5 h-5 shrink-0"
          />
          <span className="flex-1 font-medium">{msg.text}</span>
          <button onClick={() => onClose(msg.id)} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

// Sidebar Component
interface SidebarProps {
  activeNavigation: string;
  onNavigate: (nav: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigate }) => {
  const navItems = [
    { name: 'Drivers', icon: 'lucide:user' },
    { name: 'Fleet Management', icon: 'lucide:truck' },
    { name: 'Capacity Planning', icon: 'lucide:chart-bar' },
    { name: 'Dispatch Management', icon: 'lucide:send' },
  ];

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col h-screen sticky top-0">
      <div className="flex items-center gap-3 px-2 mb-7">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg">
          C
        </div>
        <div>
          <p className="font-heading font-bold tracking-tight">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>
      <nav className="space-y-1 text-sm flex-1">
        {navItems.map((item) => {
          const isActive = activeNavigation === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full min-h-11 px-3 rounded-lg flex items-center gap-3 font-medium transition-colors ${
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
      <div className="mt-auto rounded-xl bg-accent p-4">
        <p className="text-xs font-semibold text-accent-foreground tracking-wider">FIT-SAFE PLANNING</p>
        <p className="mt-1 text-sm font-heading font-bold text-foreground">Do not approve on volume alone.</p>
      </div>
    </aside>
  );
};

// Header Component
interface HeaderProps {
  onSaveScenario: () => void;
  onOpenReview: () => void;
  isSaving: boolean;
}

const Header: React.FC<HeaderProps> = ({ onSaveScenario, onOpenReview, isSaving }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div>
        <p className="text-xs text-muted-foreground">Resources / Fleet management</p>
        <h1 className="mt-1 text-2xl font-heading font-bold">Capacity Planning</h1>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onSaveScenario}
          disabled={isSaving}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Icon icon="lucide:save" className="w-4 h-4" />
              Save scenario
            </>
          )}
        </button>
        <button
          onClick={onOpenReview}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Icon icon="lucide:clipboard-check" className="w-4 h-4" />
          Review assignment
        </button>
      </div>
    </header>
  );
};

// LimitsCard Component
interface LimitsCardProps {
  payload: { current: number; max: number };
  volume: { current: number; max: number };
}

const LimitsCard: React.FC<LimitsCardProps> = ({ payload, volume }) => {
  const payloadPercent = (payload.current / payload.max) * 100;
  const volumePercent = (volume.current / volume.max) * 100;

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold">Planned load vs vehicle limits</h2>
          <p className="mt-1 text-sm text-muted-foreground">Toyota Hiace Van 12 · 1.5T panel van · proposed consolidated route</p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold">
          Review required
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
        {/* Payload Card */}
        <div className="rounded-xl bg-muted p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm font-semibold">Maximum payload</p>
            <Icon icon="lucide:scale" className="text-primary text-xl" />
          </div>
          <p className="mt-4 text-2xl font-heading font-bold">
            {payload.current} kg <span className="text-sm font-sans font-normal text-muted-foreground">of {payload.max} kg</span>
          </p>
          <div className="h-3 bg-card rounded-full overflow-hidden mt-4">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, payloadPercent)}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3 text-xs">
            <span>{payloadPercent.toFixed(1)}% utilization</span>
            <span className="font-semibold text-tertiary">{Math.abs(payload.max - payload.current)} kg {payloadPercent > 100 ? 'over limit' : 'remaining'}</span>
          </div>
        </div>

        {/* Volume Card */}
        <div className="rounded-xl bg-muted p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm font-semibold">Available cargo volume</p>
            <Icon icon="lucide:package" className="text-primary text-xl" />
          </div>
          <p className="mt-4 text-2xl font-heading font-bold">
            {volume.current.toFixed(2)} m³ <span className="text-sm font-sans font-normal text-muted-foreground">of {volume.max.toFixed(1)} m³</span>
          </p>
          <div className="h-3 bg-card rounded-full overflow-hidden mt-4">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, volumePercent)}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3 text-xs">
            <span>{volumePercent.toFixed(1)}% utilization</span>
            <span className="font-semibold text-tertiary">{Math.abs(volume.max - volume.current).toFixed(2)} m³ {volumePercent > 100 ? 'over limit' : 'remaining'}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-accent p-5">
        <div className="flex gap-3">
          <Icon icon="lucide:circle-alert" className="text-destructive text-xl shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-foreground">Dimensional fit remains an independent check</p>
            <p className="mt-1 text-sm text-accent-foreground">
              {payloadPercent > 100 || volumePercent > 100 ? 'Reduce the load before dispatch. ' : ''}Check oversized packages against the rear opening even when the total volume fits.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// PackageFitTable Component
interface PackageFitTableProps {
  packages: Package[];
  onDeletePackage: (id: string) => void;
  onAddPackageClick: () => void;
}

const PackageFitTable: React.FC<PackageFitTableProps> = ({ packages, onDeletePackage, onAddPackageClick }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-heading font-semibold">Individual package fit review</h2>
        <button
          onClick={onAddPackageClick}
          className="text-xs font-semibold bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-1.5"
        >
          <Icon icon="lucide:plus" className="w-3.5 h-3.5" />
          Add Package
        </button>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="grid grid-cols-12 gap-3 bg-muted px-4 py-3 text-xs font-semibold text-muted-foreground rounded-lg">
            <span className="col-span-4">PACKAGE</span>
            <span className="col-span-2">DIMENSIONS</span>
            <span className="col-span-2">WEIGHT</span>
            <span className="col-span-2">OPENING CHECK</span>
            <span className="col-span-2">HANDLING</span>
          </div>
          <div className="divide-y divide-border">
            {packages.map((pkg) => (
              <div key={pkg.id} className="grid grid-cols-12 gap-3 items-center px-4 py-4 text-sm hover:bg-muted/30 transition-colors group">
                <div className="col-span-4 pr-2">
                  <p className="font-semibold text-foreground">{pkg.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {pkg.id} · {pkg.source}
                  </p>
                </div>
                <span className="col-span-2 text-xs text-muted-foreground">{pkg.dimensions}</span>
                <span className="col-span-2 font-medium">{pkg.weight} kg</span>
                <span className="col-span-2">
                  <span
                    className={`font-semibold text-xs ${
                      pkg.status === 'Fits' ? 'text-tertiary' : 'text-destructive'
                    }`}
                  >
                    {pkg.status}
                  </span>
                </span>
                <div className="col-span-2 flex items-center justify-between gap-2">
                  <Badge
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      pkg.handling === 'Oversized'
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    {pkg.handling}
                  </Badge>
                  <button
                    onClick={() => onDeletePackage(pkg.id)}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive p-1 rounded transition-all"
                    title="Remove package"
                  >
                    <Icon icon="lucide:trash-2" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {packages.length === 0 && (
              <div className="text-center py-8 text-muted-foreground text-sm">
                No packages loaded. Click "Add Package" to begin.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// CargoDiagramCard Component
const CargoDiagramCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold">Cargo opening diagram</h2>
      <div className="mt-5 rounded-xl bg-muted p-6">
        <div className="h-40 border-4 border-primary rounded-lg flex flex-col items-center justify-center relative overflow-hidden bg-card">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#5B35F5_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="text-center z-10">
            <p className="font-semibold text-foreground">Rear cargo opening</p>
            <p className="text-sm text-muted-foreground mt-1">155 cm W × 118 cm H</p>
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground font-mono">
            Scale: 1:10
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-tertiary text-white px-2.5 py-1 font-medium">
            Within envelope
          </span>
          <span className="rounded-full bg-accent text-accent-foreground px-2.5 py-1 font-medium">
            Manual angle review
          </span>
        </div>
      </div>
    </div>
  );
};

// HandlingCompatibilityCard Component
const HandlingCompatibilityCard: React.FC = () => {
  const checks = [
    { label: 'Battery upright restraint', status: 'Compatible', isDanger: false },
    { label: 'Brake-disc tie-downs', status: 'Compatible', isDanger: false },
    { label: 'Oversized bumper orientation', status: 'Manual review', isDanger: true },
    { label: 'Heavy item measurement', status: 'Verify before load', isDanger: true },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold">Handling compatibility</h2>
      <div className="mt-4 space-y-4 text-sm">
        {checks.map((check, idx) => (
          <div key={idx} className="flex justify-between items-center py-1 border-b border-border/50 last:border-0">
            <span className="text-muted-foreground">{check.label}</span>
            <span className={`font-semibold ${check.isDanger ? 'text-destructive' : 'text-tertiary'}`}>
              {check.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// CapacityDecisionCard Component
interface CapacityDecisionCardProps {
  overloaded: boolean;
  onOpenReview: () => void;
}

const CapacityDecisionCard: React.FC<CapacityDecisionCardProps> = ({ onOpenReview, overloaded }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-5 shadow-theme">
      <p className="text-xs font-semibold opacity-80 tracking-wider">CAPACITY DECISION</p>
      <h2 className="mt-2 text-xl font-heading font-bold">{overloaded ? 'Capacity exceeded' : 'Conditionally eligible'}</h2>
      <p className="mt-2 text-sm opacity-80 leading-relaxed">
        {overloaded
          ? 'Reduce the load before confirming dispatch.'
          : 'Weight and volume pass. Check dimensions, handling and measurements before dispatch.'}
      </p>
      <button
        onClick={onOpenReview}
        className="mt-5 min-h-11 w-full rounded-lg bg-card text-primary text-sm font-semibold hover:bg-opacity-90 transition-colors shadow-sm"
      >
        Open assignment review
      </button>
    </div>
  );
};

// WarningsCard Component
interface WarningsCardProps {
  warnings: Warning[];
  onResolveWarning: (id: number) => void;
}

const WarningsCard: React.FC<WarningsCardProps> = ({ warnings, onResolveWarning }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold mb-4">Warnings requiring action</h2>
      <div className="space-y-4">
        {warnings.map((warning) => (
          <div key={warning.id} className="flex gap-3 items-start group">
            <Icon
              icon={warning.icon}
              className={`text-lg shrink-0 mt-0.5 ${
                warning.type === 'danger' ? 'text-destructive' : 'text-primary'
              }`}
            />
            <div className="flex-1">
              <p className="text-sm text-foreground leading-relaxed">{warning.text}</p>
              <button
                onClick={() => onResolveWarning(warning.id)}
                className="mt-1 text-xs text-primary font-semibold hover:underline flex items-center gap-1"
              >
                <Icon icon="lucide:check" className="w-3 h-3" /> Mark as verified
              </button>
            </div>
          </div>
        ))}
        {warnings.length === 0 && (
          <div className="text-center py-4 text-muted-foreground text-sm flex flex-col items-center gap-2">
            <Icon icon="lucide:shield-check" className="w-8 h-8 text-tertiary" />
            <span>All warnings resolved! Ready for dispatch.</span>
          </div>
        )}
      </div>
    </div>
  );
};

// PlanningAssumptionsCard Component
const PlanningAssumptionsCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold">Planning assumptions</h2>
      <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>Measurements are illustrative sample values.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>No load sequencing calculation is confirmed.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>Vehicle condition requires pre-dispatch inspection.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary mt-1">•</span>
          <span>Final approval remains an operational decision.</span>
        </li>
      </ul>
    </div>
  );
};

// Assignment Review Modal Component
interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  packages: Package[];
  warnings: Warning[];
  payload: { current: number; max: number };
  volume: { current: number; max: number };
  overloaded: boolean;
  onConfirmDispatch: () => void;
}

const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  packages,
  warnings,
  payload,
  volume,
  overloaded,
  onConfirmDispatch,
}) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Assignment Review">
      <div className="bg-card rounded-2xl border border-border w-full max-w-2xl shadow-2xl overflow-hidden animate-scale-in">
        <div className="p-6 border-b border-border flex justify-between items-center bg-muted/50">
          <div>
            <h3 className="text-xl font-heading font-bold">Assignment Review</h3>
            <p className="text-xs text-muted-foreground mt-0.5">DSP-LAG-0412 · Toyota Hiace Van 12</p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1 rounded-lg">
            <Icon icon="lucide:x" className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Load Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted">
              <p className="text-xs text-muted-foreground font-semibold">TOTAL PAYLOAD</p>
              <p className="text-lg font-bold mt-1">{payload.current} kg / {payload.max} kg</p>
              <p className="text-xs text-tertiary font-medium mt-1">
                {((payload.current / payload.max) * 100).toFixed(1)}% utilized
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted">
              <p className="text-xs text-muted-foreground font-semibold">TOTAL VOLUME</p>
              <p className="text-lg font-bold mt-1">{volume.current.toFixed(2)} m³ / {volume.max.toFixed(1)} m³</p>
              <p className="text-xs text-tertiary font-medium mt-1">
                {((volume.current / volume.max) * 100).toFixed(1)}% utilized
              </p>
            </div>
          </div>

          {overloaded && (
            <p role="alert" className="text-sm font-semibold text-destructive">
              Dispatch blocked. Reduce the load to fit both the payload and volume limits.
            </p>
          )}
          {/* Warnings Status */}
          <div>
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <Icon icon="lucide:alert-triangle" className="text-amber-500" />
              Outstanding Warnings ({warnings.length})
            </h4>
            {warnings.length > 0 ? (
              <div className="space-y-2">
                {warnings.map((w) => (
                  <div key={w.id} className="p-3 rounded-lg bg-rose-50 border border-rose-100 text-xs text-rose-900 flex gap-2">
                    <Icon icon="lucide:alert-circle" className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                    <span>{w.text}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100 text-xs text-emerald-900 flex gap-2 items-center">
                <Icon icon="lucide:check-circle" className="w-4 h-4 text-emerald-600" />
                <span>All listed warnings resolved.</span>
              </div>
            )}
          </div>

          {/* Package Checklist */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Package Checklist ({packages.length})</h4>
            <div className="border border-border rounded-xl divide-y divide-border overflow-hidden">
              {packages.map((pkg) => (
                <div key={pkg.id} className="p-3 flex justify-between items-center text-xs hover:bg-muted/30">
                  <div>
                    <p className="font-semibold">{pkg.name}</p>
                    <p className="text-muted-foreground">{pkg.dimensions} · {pkg.weight} kg</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${
                    pkg.status === 'Fits' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {pkg.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border bg-muted/30 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirmDispatch}
            disabled={overloaded}
            className="disabled:opacity-50 disabled:cursor-not-allowed px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Icon icon="lucide:truck" className="w-4 h-4" />
            Confirm & Dispatch
          </button>
        </div>
      </div>
    </Modal>
  );
};

// Vehicle Details Modal Component
interface VehicleDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VehicleDetailsModal: React.FC<VehicleDetailsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Vehicle Record: Van 12">
      <div className="bg-card rounded-2xl border border-border w-full max-w-lg shadow-2xl overflow-hidden animate-scale-in">
        <div className="p-6 border-b border-border flex justify-between items-center bg-muted/50">
          <div>
            <h3 className="text-xl font-heading font-bold">Vehicle Record: Van 12</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Toyota Hiace Panel Van · DSP-LAG-0412</p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground p-1 rounded-lg">
            <Icon icon="lucide:x" className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">License Plate</p>
              <p className="font-semibold mt-0.5">LAG-882-XP</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Status</p>
              <p className="font-semibold mt-0.5 text-tertiary">Active / Available</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Max Payload</p>
              <p className="font-semibold mt-0.5">1,000 kg</p>
            </div>
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Max Volume</p>
              <p className="font-semibold mt-0.5">6.0 m³</p>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="font-semibold mb-2">Physical Dimensions</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cargo Length</span>
                <span>293 cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cargo Width</span>
                <span>154 cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cargo Height</span>
                <span>133 cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rear Door Opening</span>
                <span>155 cm W × 118 cm H</span>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="font-semibold mb-2">Assigned Driver</h4>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                KO
              </div>
              <div>
                <p className="font-semibold">Kelechi Okafor</p>
                <p className="text-xs text-muted-foreground">Class B Commercial License · Active</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border bg-muted/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Close Record
          </button>
        </div>
      </div>
    </Modal>
  );
};

// Add Package Modal Component
interface AddPackageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (pkg: Omit<Package, 'id'>) => void;
}

const AddPackageModal: React.FC<AddPackageModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [volume, setVolume] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [handling, setHandling] = useState<Package['handling']>('Secured load');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !weight || !volume || !length || !width || !height) return;

    const dimensions = `${length} × ${width} × ${height} cm`;
    const isOversized = parseInt(length) > 150 || parseInt(width) > 100;

    onAdd({
      name,
      dimensions,
      weight: parseFloat(weight),
      volume: parseFloat(volume),
      status: isOversized ? 'Review opening' : 'Fits',
      handling: isOversized ? 'Oversized' : handling,
      source: 'manual entry',
    });

    // Reset form
    setName('');
    setWeight('');
    setVolume('');
    setLength('');
    setWidth('');
    setHeight('');
    setHandling('Secured load');
    onClose();
  };

  return (
    <Modal onClose={onClose} label="Add New Package">
      <form
        onSubmit={handleSubmit}
        className="bg-card rounded-2xl border border-border w-full max-w-md shadow-2xl overflow-hidden animate-scale-in"
      >
        <div className="p-6 border-b border-border flex justify-between items-center bg-muted/50">
          <h3 className="text-lg font-heading font-bold">Add New Package</h3>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">PACKAGE NAME</label>
            <Input
              type="text"
              required
              placeholder="e.g., Toyota brake discs × 4"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">WEIGHT (KG)</label>
              <Input
                type="number"
                required
                min="1"
                placeholder="e.g., 45"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">VOLUME (M³)</label>
              <Input
                type="number"
                required
                step="0.01"
                min="0.01"
                placeholder="e.g., 0.15"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">DIMENSIONS (CM)</label>
            <div className="grid grid-cols-3 gap-2">
              <Input
                type="number"
                required
                placeholder="L"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Input
                type="number"
                required
                placeholder="W"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Input
                type="number"
                required
                placeholder="H"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">HANDLING REQUIREMENT</label>
            <Select
              value={handling}
              onChange={(e) => setHandling(e.target.value as Package['handling'])}
              className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-card"
            >
              <option value="Secured load">Secured load</option>
              <option value="Upright only">Upright only</option>
              <option value="Fragile packed">Fragile packed</option>
            </Select>
          </div>
        </div>

        <div className="p-6 border-t border-border bg-muted/30 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Add to Load
          </button>
        </div>
      </form>
    </Modal>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const CapacityPlanning: React.FC = () => {
  // State Variables
  const [activeNavigation, setActiveNavigation] = useState<string>('Capacity Planning');
  const [packages, setPackages] = useState<Package[]>([
    {
      id: 'CM-LAG-2208',
      name: 'Toyota brake discs × 4',
      dimensions: '62 × 46 × 24 cm',
      weight: 62,
      volume: 0.42,
      status: 'Fits',
      handling: 'Secured load',
      source: 'physically unverified',
    },
    {
      id: 'CM-LAG-2210',
      name: 'Corolla front bumper',
      dimensions: '172 × 54 × 38 cm',
      weight: 18,
      volume: 0.85,
      status: 'Review opening',
      handling: 'Oversized',
      source: 'seller declared',
    },
    {
      id: 'CM-LAG-2206',
      name: 'Honda battery × 2',
      dimensions: '34 × 18 × 23 cm',
      weight: 44,
      volume: 0.25,
      status: 'Fits',
      handling: 'Upright only',
      source: 'manufacturer specified',
    },
    {
      id: 'CM-LAG-2212',
      name: 'Accord alternators × 5',
      dimensions: '44 × 31 × 27 cm',
      weight: 62,
      volume: 0.3,
      status: 'Fits',
      handling: 'Fragile packed',
      source: 'system estimated',
    },
  ]);

  const [warnings, setWarnings] = useState<Warning[]>([
    {
      id: 1,
      text: 'Bumper width exceeds direct opening clearance; confirm loading orientation.',
      type: 'danger',
      icon: 'lucide:circle-alert',
    },
    {
      id: 2,
      text: '62 kg brake-disc package remains physically unverified.',
      type: 'danger',
      icon: 'lucide:scale',
    },
    {
      id: 3,
      text: 'Battery packs require upright restraint and isolation check.',
      type: 'info',
      icon: 'lucide:shield',
    },
  ]);

  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState<boolean>(false);
  const [isAddPackageModalOpen, setIsAddPackageModalOpen] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Dynamic limits calculation based on packages
  const maxPayload = 1000;
  const maxVolume = 6.0;

  const currentPayload = packages.reduce((sum, pkg) => sum + pkg.weight, 0);
  const currentVolume = Number(packages.reduce((sum, pkg) => sum + pkg.volume, 0).toFixed(2));
  const overloaded = currentPayload > maxPayload || currentVolume > maxVolume;

  // Toast Helpers
  const addToast = useCallback((text: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Event Handlers
  const handleSaveScenario = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      addToast('Capacity planning scenario saved successfully!', 'success');
    }, 1200);
  };

  const handleOpenReview = () => {
    setIsReviewModalOpen(true);
  };

  const handleNavigation = (nav: string) => {
    setActiveNavigation(nav);
    addToast(`Navigated to ${nav}`, 'info');
  };

  const handleViewVehicleRecord = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsVehicleModalOpen(true);
  };

  const handleDeletePackage = (id: string) => {
    const pkgToDelete = packages.find((p) => p.id === id);
    setPackages((prev) => prev.filter((p) => p.id !== id));
    if (pkgToDelete) {
      addToast(`Removed "${pkgToDelete.name}" from load list`, 'info');
    }
  };

  const handleAddPackage = (newPkg: Omit<Package, 'id'>) => {
    const id = `CM-LAG-${Math.floor(1000 + Math.random() * 9000)}`;
    const fullPkg: Package = { ...newPkg, id };
    setPackages((prev) => [...prev, fullPkg]);
    addToast(`Added "${newPkg.name}" to load list`, 'success');
  };

  const handleResolveWarning = (id: number) => {
    setWarnings((prev) => prev.filter((w) => w.id !== id));
    addToast('Warning marked as verified', 'success');
  };

  const handleConfirmDispatch = () => {
    if (overloaded) return;
    setIsReviewModalOpen(false);
    addToast('Dispatch confirmed! Route sheet generated.', 'success');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeNavigation={activeNavigation} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <Header
            onSaveScenario={handleSaveScenario}
            onOpenReview={handleOpenReview}
            isSaving={isSaving}
          />

          {/* Page Body */}
          <div className="p-7 max-w-[1600px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Illustrative load-fit review for DSP-LAG-0412 · Values require physical measurement and dispatcher confirmation.
                </p>
              </div>
              <button
                onClick={handleViewVehicleRecord}
                className="text-sm text-primary font-semibold hover:underline flex items-center gap-1 shrink-0"
              >
                <Icon icon="lucide:external-link" className="w-4 h-4" />
                Vehicle record: Van 12
              </button>
            </div>

            {/* Grid Layout */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (8/12 width) */}
              <div className="lg:col-span-8 space-y-6">
                {/* Limits Card */}
                <LimitsCard
                  payload={{ current: currentPayload, max: maxPayload }}
                  volume={{ current: currentVolume, max: maxVolume }}
                />

                {/* Package Fit Table */}
                <PackageFitTable
                  packages={packages}
                  onDeletePackage={handleDeletePackage}
                  onAddPackageClick={() => setIsAddPackageModalOpen(true)}
                />

                {/* Cargo & Compatibility Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CargoDiagramCard />
                  <HandlingCompatibilityCard />
                </div>
              </div>

              {/* Right Column (4/12 width) */}
              <aside className="lg:col-span-4 space-y-6">
                {/* Capacity Decision Card */}
                <CapacityDecisionCard overloaded={overloaded} onOpenReview={handleOpenReview} />

                {/* Warnings Card */}
                <WarningsCard warnings={warnings} onResolveWarning={handleResolveWarning} />

                {/* Planning Assumptions Card */}
                <PlanningAssumptionsCard />
              </aside>
            </section>
          </div>
        </main>
      </div>

      {/* Modals */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        packages={packages}
        warnings={warnings}
        payload={{ current: currentPayload, max: maxPayload }}
        volume={{ current: currentVolume, max: maxVolume }}
        overloaded={overloaded}
        onConfirmDispatch={handleConfirmDispatch}
      />

      <VehicleDetailsModal isOpen={isVehicleModalOpen} onClose={() => setIsVehicleModalOpen(false)} />

      <AddPackageModal
        isOpen={isAddPackageModalOpen}
        onClose={() => setIsAddPackageModalOpen(false)}
        onAdd={handleAddPackage}
      />

      {/* Toast Notifications */}
      <Toast messages={toasts} onClose={removeToast} />
    </div>
  );
};

export default CapacityPlanning;