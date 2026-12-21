import { Modal } from '../components/ui';
import { Badge, Input, Textarea } from '../components/ui';
import React, { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Measurements {
  netWeight: number;
  packagingWeight: number;
  packedWeight: number;
  chargeableWeight: number;
  length: number;
  width: number;
  height: number;
  volume: number;
  volumetricWeight: number;
}

interface ProductDetailsType {
  oem: string;
  name: string;
  status: 'Physically verified' | 'Manufacturer specified' | 'Seller declared' | 'System estimated' | 'Unverified';
  lastVerified: string;
  measurements: Measurements;
}

interface SidebarProps {
  activeNavigation: string;
  onNavigate: (nav: string) => void;
}

interface HeaderProps {
  onShare: () => void;
  onSubmitReview: () => void;
  isSubmittingReview: boolean;
}

interface ProductHeaderProps {
  product: ProductDetailsType;
}

interface ShippingMeasurementsProps {
  measurements: Measurements;
}

interface MeasurementAuthorizationProps {
  onRequestReMeasurement: () => void;
  onOpenOverride: () => void;
  onConfirmSpec: () => void;
  isReMeasuring: boolean;
  isConfirming: boolean;
}

interface WeightEstimationProps {
  product: ProductDetailsType;
}

interface OverrideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string, newNetWeight: number, newPackagingWeight: number) => void;
  currentNetWeight: number;
  currentPackagingWeight: number;
}

interface ToastProps {
  message: string;
  type: 'success' | 'info' | 'error';
  onClose: () => void;
}

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgClass = 
    type === 'success' ? 'bg-emerald-500 text-white' :
    type === 'error' ? 'bg-rose-500 text-white' :
    'bg-blue-500 text-white';

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg transition-all transform translate-y-0 ${bgClass}`}>
      <Icon icon={type === 'success' ? 'lucide:check-circle' : 'lucide:info'} className="text-xl shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="hover:opacity-80 ml-2">
        <Icon icon="lucide:x" className="text-lg" />
      </button>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigate }) => {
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
          <button
            onClick={() => onNavigate('Overview')}
            className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
              activeNavigation === 'Overview'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <Icon icon="lucide:layout-dashboard" className="text-lg" />
            Overview
          </button>
          <button
            onClick={() => onNavigate('Orders & Shipments')}
            className={`w-full min-h-10 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
              activeNavigation === 'Orders & Shipments'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <Icon icon="lucide:package" className="text-lg" />
            Orders &amp; Shipments
          </button>
        </div>
        <div>
          <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">RESOURCES</p>
          <button
            onClick={() => onNavigate('Weight Catalogue')}
            className={`w-full min-h-11 px-3 flex items-center gap-3 rounded-lg transition-colors text-left ${
              activeNavigation === 'Weight Catalogue'
                ? 'bg-secondary text-secondary-foreground font-semibold'
                : 'text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <Icon icon="lucide:scale" className="text-lg" />
            Weight &amp; Dimensions
          </button>
        </div>
      </nav>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ onShare, onSubmitReview, isSubmittingReview }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-8 flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        <span className="text-primary font-medium cursor-pointer hover:underline">Weight Catalogue</span>
        <span className="px-2">/</span>
        <span className="text-foreground">Product specification</span>
      </p>
      <div className="flex gap-3">
        <button
          onClick={onShare}
          className="h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground"
        >
          <Icon icon="lucide:share-2" />
          Share spec
        </button>
        <button
          onClick={onSubmitReview}
          disabled={isSubmittingReview}
          className="h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isSubmittingReview ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Icon icon="lucide:send" />
              Submit for review
            </>
          )}
        </button>
      </div>
    </header>
  );
};

const ProductHeader: React.FC<ProductHeaderProps> = ({ product }) => {
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Physically verified':
        return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'Manufacturer specified':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'Seller declared':
        return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'System estimated':
        return 'bg-purple-100 text-purple-800 border border-purple-200';
      default:
        return 'bg-rose-100 text-rose-800 border border-rose-200';
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
      <div>
        <button className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline">
          <Icon icon="lucide:arrow-left" />
          All catalogue products
        </button>
        <div className="flex flex-wrap items-center gap-4 mt-3">
          <div className="h-14 w-14 rounded-xl bg-secondary text-primary flex items-center justify-center shrink-0">
            <Icon icon="lucide:disc-3" className="text-3xl" />
          </div>
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">{product.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Illustrative shipping specification · OEM {product.oem}
            </p>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusBadgeClass(product.status)}`}>
            {product.status}
          </span>
        </div>
      </div>
      <div className="rounded-lg bg-secondary px-4 py-3 shrink-0">
        <p className="text-xs text-secondary-foreground font-medium">LAST VERIFIED</p>
        <p className="mt-1 text-sm font-semibold text-secondary-foreground">{product.lastVerified}</p>
      </div>
    </div>
  );
};

const ProductIdentification: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Product identification</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5 text-sm">
        <div>
          <p className="text-xs font-semibold text-muted-foreground">VEHICLE COMPATIBILITY</p>
          <p className="mt-2 font-semibold text-foreground">Toyota Corolla</p>
          <p className="text-muted-foreground">2014–2019 · E170</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">MANUFACTURER</p>
          <p className="mt-2 font-semibold text-foreground">Toyota Genuine Parts</p>
          <p className="text-muted-foreground">Braking system component</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">MATERIAL</p>
          <p className="mt-2 font-semibold text-foreground">Ventilated cast iron</p>
          <p className="text-muted-foreground">Single disc / boxed pair</p>
        </div>
      </div>
    </div>
  );
};

const ShippingMeasurements: React.FC<ShippingMeasurementsProps> = ({ measurements }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Shipping measurements</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Illustrative measurements recorded at receiving; verified values are safe to use for pricing.
          </p>
        </div>
        <Badge className="rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1 text-xs font-semibold shrink-0">
          Physical measurement
        </Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Net weight</p>
          <p className="mt-2 font-heading text-xl font-bold text-foreground">{measurements.netWeight} kg</p>
        </div>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Packaging weight</p>
          <p className="mt-2 font-heading text-xl font-bold text-foreground">{measurements.packagingWeight} kg</p>
        </div>
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs text-secondary-foreground">Packed weight</p>
          <p className="mt-2 font-heading text-xl font-bold text-secondary-foreground">{measurements.packedWeight} kg</p>
        </div>
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs text-secondary-foreground">Chargeable weight</p>
          <p className="mt-2 font-heading text-xl font-bold text-secondary-foreground">{measurements.chargeableWeight} kg</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <div className="rounded-lg border border-border p-4">
          <p className="text-xs text-muted-foreground">Length</p>
          <p className="mt-2 font-semibold text-foreground">{measurements.length} cm</p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <p className="text-xs text-muted-foreground">Width</p>
          <p className="mt-2 font-semibold text-foreground">{measurements.width} cm</p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <p className="text-xs text-muted-foreground">Height</p>
          <p className="mt-2 font-semibold text-foreground">{measurements.height} cm</p>
        </div>
        <div className="rounded-lg border border-border p-4">
          <p className="text-xs text-muted-foreground">Volume / volumetric</p>
          <p className="mt-2 font-semibold text-foreground">
            {measurements.volume} m³ / {measurements.volumetricWeight} kg
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-lg bg-accent p-4 flex gap-3">
        <Icon icon="lucide:info" className="text-primary text-lg shrink-0 mt-0.5" />
        <p className="text-sm text-foreground">
          Handling classification:{' '}
          <span className="font-semibold">Dense metal component · standard protective packaging.</span> Values are
          illustrative and retain their source record.
        </p>
      </div>
    </div>
  );
};

const MeasurementAuthorization: React.FC<MeasurementAuthorizationProps> = ({
  onRequestReMeasurement,
  onOpenOverride,
  onConfirmSpec,
  isReMeasuring,
  isConfirming,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground">Measurement record &amp; authorization</h2>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-xs font-semibold text-muted-foreground">SOURCE</p>
          <p className="mt-2 font-semibold text-foreground">Ikeja Hub scale + dimension bench</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">RECORDED BY</p>
          <p className="mt-2 font-semibold text-foreground">Chiamaka Okoli · 20 Nov, 09:42</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">CONFIDENCE</p>
          <p className="mt-2 font-semibold text-emerald-600 flex items-center gap-1">
            <Icon icon="lucide:shield-check" />
            High · physical workflow completed
          </p>
        </div>
      </div>
      <div className="mt-5 pt-5 border-t border-border flex flex-wrap gap-3">
        <button
          onClick={onRequestReMeasurement}
          disabled={isReMeasuring}
          className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors flex items-center gap-2 text-foreground disabled:opacity-50"
        >
          {isReMeasuring ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin" />
              Requesting...
            </>
          ) : (
            'Request re-measurement'
          )}
        </button>
        <button
          onClick={onOpenOverride}
          className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors text-foreground"
        >
          Override with reason
        </button>
        <button
          onClick={onConfirmSpec}
          disabled={isConfirming}
          className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
        >
          {isConfirming ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin" />
              Confirming...
            </>
          ) : (
            'Confirm specification'
          )}
        </button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Authorized logistics administrators must provide an auditable reason before overriding any measurement.
      </p>
    </div>
  );
};

const WeightEstimation: React.FC<WeightEstimationProps> = ({ product }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Weight estimation</h2>
      <p className="mt-1 text-sm text-muted-foreground">Reference only — estimates do not replace a physical measurement.</p>
      <div className="mt-4 space-y-4">
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Suggested estimated weight</p>
          <p className="mt-1 font-heading text-xl font-bold text-foreground">7.4 kg</p>
          <p className="mt-1 text-xs text-muted-foreground">Range 6.9–8.1 kg</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">ESTIMATION SOURCE</p>
          <p className="mt-1 text-sm text-foreground">Manufacturer sheet + comparable brake disc records</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">CONFIDENCE</p>
          <p className="mt-1 text-sm font-semibold text-primary">High before verification</p>
        </div>
        <div className="border-t border-border pt-4">
          <p className="text-xs font-semibold text-muted-foreground">OTHER SUBMISSIONS</p>
          <p className="mt-2 text-sm text-foreground">
            Seller-provided: <span className="font-semibold">7.2 kg</span>
          </p>
          <p className="mt-1 text-sm text-foreground">
            Physically measured:{' '}
            <span className="font-semibold text-emerald-600">{product.measurements.packedWeight} kg</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const SourceStatusGuide: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Source status guide</h2>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-start gap-2">
          <Badge className="rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 text-xs font-semibold shrink-0">
            Physically verified
          </Badge>
          <p className="text-muted-foreground text-xs">Measured at a CADNA MART facility.</p>
        </div>
        <div className="flex items-start gap-2">
          <Badge className="rounded-full bg-blue-100 text-blue-800 border border-blue-200 px-2 py-0.5 text-xs font-semibold shrink-0">
            Manufacturer specified
          </Badge>
          <p className="text-muted-foreground text-xs">From technical documentation.</p>
        </div>
        <div className="flex items-start gap-2">
          <Badge className="rounded-full bg-amber-100 text-amber-800 border border-amber-200 px-2 py-0.5 text-xs font-semibold shrink-0">
            Seller declared
          </Badge>
          <p className="text-muted-foreground text-xs">Awaiting evidence or measurement.</p>
        </div>
        <div className="flex items-start gap-2">
          <Badge className="rounded-full bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 text-xs font-semibold shrink-0">
            System estimated
          </Badge>
          <p className="text-muted-foreground text-xs">For planning only.</p>
        </div>
        <div className="flex items-start gap-2">
          <Badge className="rounded-full bg-rose-100 text-rose-800 border border-rose-200 px-2 py-0.5 text-xs font-semibold shrink-0">
            Unverified
          </Badge>
          <p className="text-muted-foreground text-xs">Not approved for final pricing.</p>
        </div>
      </div>
    </div>
  );
};

const OverrideModal: React.FC<OverrideModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  currentNetWeight,
  currentPackagingWeight,
}) => {
  const [netWeight, setNetWeight] = useState<number>(currentNetWeight);
  const [packagingWeight, setPackagingWeight] = useState<number>(currentPackagingWeight);
  const [reason, setReason] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setNetWeight(currentNetWeight);
      setPackagingWeight(currentPackagingWeight);
      setReason('');
      setError('');
    }
  }, [isOpen, currentNetWeight, currentPackagingWeight]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError('An auditable reason is required to override measurements.');
      return;
    }
    if (netWeight <= 0 || packagingWeight < 0) {
      setError('Please enter valid weight values.');
      return;
    }
    onSubmit(reason, netWeight, packagingWeight);
  };

  return (
    <Modal onClose={onClose} label="Override Measurements">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <Icon icon="lucide:x" className="text-xl" />
        </button>
        <h3 className="text-lg font-heading font-bold text-foreground mb-2">Override Measurements</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Provide updated physical measurements and a mandatory auditable reason for this override.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">NET WEIGHT (KG)</label>
              <Input
                type="number"
                step="0.1"
                value={netWeight}
                onChange={(e) => setNetWeight(parseFloat(e.target.value) || 0)}
                className="w-full h-10 px-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">PACKAGING WEIGHT (KG)</label>
              <Input
                type="number"
                step="0.1"
                value={packagingWeight}
                onChange={(e) => setPackagingWeight(parseFloat(e.target.value) || 0)}
                className="w-full h-10 px-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">AUDITABLE REASON</label>
            <Textarea
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError('');
              }}
              placeholder="e.g., Recalibrated scale adjustment, packaging material updated..."
              className="w-full p-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
              required
            />
          </div>

          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 text-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
            >
              Save Override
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

const ProductWeightDetails: React.FC = () => {
  // State variables
  const [activeNavigation, setActiveNavigation] = useState<string>('Weight Catalogue');
  const [productDetails, setProductDetails] = useState<ProductDetailsType>({
    oem: '43512-02140',
    name: 'Toyota Corolla front brake disc',
    status: 'Physically verified',
    lastVerified: '20 Nov 2024 · Ikeja Hub',
    measurements: {
      netWeight: 6.8,
      packagingWeight: 0.8,
      packedWeight: 7.6,
      chargeableWeight: 7.6,
      length: 31,
      width: 31,
      height: 10,
      volume: 0.0096,
      volumetricWeight: 1.9,
    },
  });

  const [isOverrideModalOpen, setIsOverrideModalOpen] = useState<boolean>(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);
  const [isReMeasuring, setIsReMeasuring] = useState<boolean>(false);
  const [isConfirming, setIsConfirming] = useState<boolean>(false);

  // Toast notifications state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Inject custom CSS variables to ensure theme colors are active
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--background', '#FFFFFF');
    root.style.setProperty('--foreground', '#111827');
    root.style.setProperty('--primary', '#5B35F5');
    root.style.setProperty('--primary-foreground', '#FFFFFF');
    root.style.setProperty('--secondary', '#F6F2FF');
    root.style.setProperty('--secondary-foreground', '#24134F');
    root.style.setProperty('--tertiary', '#16A34A');
    root.style.setProperty('--muted', '#F3F4F6');
    root.style.setProperty('--muted-foreground', '#617188');
    root.style.setProperty('--accent', '#FCE7F3');
    root.style.setProperty('--accent-foreground', '#24134F');
    root.style.setProperty('--card', '#FFFFFF');
    root.style.setProperty('--card-foreground', '#111827');
    root.style.setProperty('--destructive', '#DC2626');
    root.style.setProperty('--border', '#E5E7EB');
    root.style.setProperty('--input', '#E5E7EB');
    root.style.setProperty('--ring', '#5B35F5');
  }, []);

  // Event Handlers
  const handleNavigation = (nav: string) => {
    setActiveNavigation(nav);
    setToast({ message: `Navigated to ${nav}`, type: 'info' });
  };

  const handleShareSpec = () => {
    const dummyUrl = window.location.href;
    navigator.clipboard.writeText(dummyUrl).then(() => {
      setToast({ message: 'Specification link copied to clipboard!', type: 'success' });
    }).catch(() => {
      setToast({ message: 'Failed to copy link.', type: 'error' });
    });
  };

  const handleSubmitForReview = () => {
    setIsSubmittingReview(true);
    setTimeout(() => {
      setIsSubmittingReview(false);
      setToast({ message: 'Specification submitted to the verification queue.', type: 'success' });
    }, 1500);
  };

  const handleRequestReMeasurement = () => {
    setIsReMeasuring(true);
    setTimeout(() => {
      setIsReMeasuring(false);
      setToast({ message: 'Product flagged for re-measurement at Ikeja Hub.', type: 'info' });
    }, 1200);
  };

  const handleOpenOverrideModal = () => {
    setIsOverrideModalOpen(true);
  };

  const handleConfirmSpecification = () => {
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      setToast({ message: 'Physical measurements successfully confirmed and locked.', type: 'success' });
    }, 1200);
  };

  const submitOverride = (reason: string, newNetWeight: number, newPackagingWeight: number) => {
    setIsOverrideModalOpen(false);

    // Calculate new packed and chargeable weights
    const packedWeight = parseFloat((newNetWeight + newPackagingWeight).toFixed(2));
    const volumetricWeight = productDetails.measurements.volumetricWeight;
    const chargeableWeight = Math.max(packedWeight, volumetricWeight);

    setProductDetails((prev) => ({
      ...prev,
      status: 'Physically verified',
      lastVerified: `Just now · Admin Override`,
      measurements: {
        ...prev.measurements,
        netWeight: newNetWeight,
        packagingWeight: newPackagingWeight,
        packedWeight,
        chargeableWeight,
      },
    }));

    setToast({
      message: `Measurements updated successfully. Reason: "${reason.substring(0, 30)}..."`,
      type: 'success',
    });
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col relative font-sans">
      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar activeNavigation={activeNavigation} onNavigate={handleNavigation} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {/* Header Component */}
          <Header
            onShare={handleShareSpec}
            onSubmitReview={handleSubmitForReview}
            isSubmittingReview={isSubmittingReview}
          />

          <div className="p-8 max-w-[1440px] mx-auto">
            {/* Product Header */}
            <ProductHeader product={productDetails} />

            {/* Grid Layout for Details */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column (2/3 width on large screens) */}
              <div className="lg:col-span-2 space-y-6">
                {/* Product Identification */}
                <ProductIdentification />

                {/* Shipping Measurements */}
                <ShippingMeasurements measurements={productDetails.measurements} />

                {/* Measurement Authorization */}
                <MeasurementAuthorization
                  onRequestReMeasurement={handleRequestReMeasurement}
                  onOpenOverride={handleOpenOverrideModal}
                  onConfirmSpec={handleConfirmSpecification}
                  isReMeasuring={isReMeasuring}
                  isConfirming={isConfirming}
                />
              </div>

              {/* Right Column (1/3 width on large screens) */}
              <div className="space-y-6">
                {/* Weight Estimation */}
                <WeightEstimation product={productDetails} />

                {/* Source Status Guide */}
                <SourceStatusGuide />
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Override Modal */}
      <OverrideModal
        isOpen={isOverrideModalOpen}
        onClose={() => setIsOverrideModalOpen(false)}
        onSubmit={submitOverride}
        currentNetWeight={productDetails.measurements.netWeight}
        currentPackagingWeight={productDetails.measurements.packagingWeight}
      />

      {/* Toast Notifications */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
};

export default ProductWeightDetails;