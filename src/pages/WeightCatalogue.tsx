import { Modal, NotificationRegion } from '../components/ui';
import { Input, Select } from '../components/ui';
import React, { useState, useEffect, useMemo } from 'react';
import { Icon } from '@iconify/react';

// ==========================================
// TYPES & INTERFACES
// ==========================================

interface Product {
  id: string;
  name: string;
  category: string;
  vehicle: string;
  make: string;
  oemNo: string;
  netWeight: string;
  packedWeight: string;
  dimensions: string;
  volWeight: string;
  source: string;
  status: 'Verified' | 'Specified' | 'Review needed' | 'Unverified';
  updated: string;
  flags: string[];
  description?: string;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface HeaderProps {
  globalSearchQuery: string;
  onGlobalSearchChange: (query: string) => void;
  onNotificationClick: () => void;
  onProfileClick: () => void;
}

interface StatCardProps {
  icon: string;
  value: string;
  label: string;
  iconColorClass: string;
  bgColorClass?: string;
  textColorClass?: string;
}

interface CatalogueFiltersProps {
  reviewOnly: boolean;
  tableSearchQuery: string;
  onTableSearchChange: (query: string) => void;
  selectedVehicleMake: string | null;
  onVehicleMakeChange: (make: string | null) => void;
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  selectedFlags: string[];
  onFlagToggle: (flag: string) => void;
  onClearFilters: () => void;
}

interface CatalogueTableRowProps {
  product: Product;
  onAction: (product: Product) => void;
}

interface CatalogueTableProps {
  products: Product[];
  onAction: (product: Product) => void;
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onSave: (updatedProduct: Product) => void;
}

// ==========================================
// MOCK DATA
// ==========================================

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Toyota Corolla front brake disc',
    category: 'Braking',
    vehicle: 'Toyota Corolla 2014–19',
    make: 'Toyota',
    oemNo: '43512-02140',
    netWeight: '6.8 kg',
    packedWeight: '7.6 kg',
    dimensions: '31 × 31 × 10 cm',
    volWeight: '1.9 kg',
    source: 'Physical measure',
    status: 'Verified',
    updated: '20 Nov',
    flags: ['Heavy items'],
    description: 'High-grade replacement front brake disc designed for optimal heat dissipation and braking performance.'
  },
  {
    id: '2',
    name: 'Honda Accord alternator',
    category: 'Electrical',
    vehicle: 'Honda Accord 2008–12',
    make: 'Honda',
    oemNo: '31100-R40-A01',
    netWeight: '5.4 kg',
    packedWeight: '6.2 kg',
    dimensions: '34 × 24 × 22 cm',
    volWeight: '3.6 kg',
    source: 'Manufacturer',
    status: 'Specified',
    updated: '18 Nov',
    flags: ['Fragile'],
    description: '12V alternator ensuring consistent power delivery and battery charging for specified Honda Accord models.'
  },
  {
    id: '3',
    name: '75Ah maintenance-free battery',
    category: 'Electrical',
    vehicle: 'Universal',
    make: 'Universal',
    oemNo: 'DIN75-MF',
    netWeight: '18.6 kg',
    packedWeight: '20.1 kg',
    dimensions: '28 × 18 × 22 cm',
    volWeight: '2.2 kg',
    source: 'Seller declared',
    status: 'Review needed',
    updated: 'Today',
    flags: ['Heavy items', 'Special handling'],
    description: 'Heavy-duty lead-acid battery with high cold cranking amps, requiring careful upright shipping.'
  },
  {
    id: '4',
    name: 'Toyota Hilux front bumper',
    category: 'Body parts',
    vehicle: 'Toyota Hilux 2016–22',
    make: 'Toyota',
    oemNo: '52119-0K960',
    netWeight: '11.2 kg',
    packedWeight: '14.8 kg',
    dimensions: '182 × 42 × 58 cm',
    volWeight: '88.7 kg',
    source: 'System estimate',
    status: 'Unverified',
    updated: '17 Nov',
    flags: ['Oversized'],
    description: 'OEM replacement front bumper cover. Extremely high volumetric weight due to large physical dimensions.'
  },
  {
    id: '5',
    name: 'Mercedes-Benz C-Class Shock Absorber',
    category: 'Suspension',
    vehicle: 'Mercedes-Benz C-Class 2015–21',
    make: 'Mercedes-Benz',
    oemNo: '2053200130',
    netWeight: '3.1 kg',
    packedWeight: '3.8 kg',
    dimensions: '65 × 15 × 15 cm',
    volWeight: '2.9 kg',
    source: 'Physical measure',
    status: 'Verified',
    updated: '15 Nov',
    flags: [],
    description: 'Premium gas-pressurized shock absorber for rear axle suspension comfort and stability.'
  },
  {
    id: '6',
    name: 'Ford Ranger Tailgate Assembly',
    category: 'Body parts',
    vehicle: 'Ford Ranger 2012–20',
    make: 'Ford',
    oemNo: 'AB39-2140210',
    netWeight: '22.0 kg',
    packedWeight: '25.5 kg',
    dimensions: '145 × 60 × 18 cm',
    volWeight: '31.3 kg',
    source: 'System estimate',
    status: 'Review needed',
    updated: 'Yesterday',
    flags: ['Heavy items', 'Oversized'],
    description: 'Complete steel tailgate assembly. Requires freight shipping and specialized pallet handling.'
  },
  {
    id: '7',
    name: 'Nissan Almera Cabin Air Filter',
    category: 'Filters',
    vehicle: 'Nissan Almera 2011–18',
    make: 'Nissan',
    oemNo: '27277-1HA0A',
    netWeight: '0.15 kg',
    packedWeight: '0.3 kg',
    dimensions: '22 × 20 × 3 cm',
    volWeight: '0.3 kg',
    source: 'Manufacturer',
    status: 'Verified',
    updated: '12 Nov',
    flags: [],
    description: 'Activated carbon cabin air filter for clean, allergen-free interior ventilation.'
  }
];

const VEHICLE_MAKES = ['Toyota', 'Honda', 'Universal', 'Mercedes-Benz', 'Ford', 'Nissan'];
const CATEGORIES = ['Braking', 'Electrical', 'Body parts', 'Suspension', 'Filters'];
const ALL_FLAGS = ['Heavy items', 'Oversized', 'Fragile', 'Special handling'];

// ==========================================
// HELPER SUB-COMPONENTS
// ==========================================

const ThemeStyles: React.FC = () => (
  <style dangerouslySetInnerHTML={{ __html: `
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
      --shadow-offset-x: 0;
      --shadow-offset-y: 10;
      --shadow-blur: 30;
      --shadow-spread: -8;
      --shadow-color: rgba(15, 23, 42, 0.12);
      --tertiary-foreground: #FFFFFF;
      --destructive-foreground: #FFFFFF;
      --secondary-text: #787580;
      --accent-text: #84717C;
      --destructive-text: #DC2626;
    }
    .brand-gradient { background-image: linear-gradient(135deg, var(--primary), var(--accent)); }
    .shadow-theme {
      box-shadow:
        calc(var(--shadow-offset-x, 0) * 1px) calc(var(--shadow-offset-y, 10) * 1px)
        calc(var(--shadow-blur, 30) * 1px) calc(var(--shadow-spread, -8) * 1px)
        var(--shadow-color, rgba(15, 23, 42, 0.12));
    }
    .bg-card { color: var(--card-foreground); background-color: var(--card); }
    .bg-secondary { color: var(--secondary-foreground); background-color: var(--secondary); }
    .bg-primary { color: var(--primary-foreground); background-color: var(--primary); }
    .bg-accent { color: var(--accent-foreground); background-color: var(--accent); }
    .bg-muted { color: var(--muted-foreground); background-color: var(--muted); }
    .border-border { border-color: var(--border); }
    .text-muted-foreground { color: var(--muted-foreground); }
    .text-primary { color: var(--primary); }
    .text-secondary { color: var(--secondary-text); }
    .text-tertiary { color: var(--tertiary); }
    .text-accent { color: var(--accent-text); }
    .text-destructive { color: var(--destructive-text); }
  `}} />
);

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard', group: 'OPERATIONS' },
    { name: 'Orders & Shipments', icon: 'lucide:package', group: 'OPERATIONS' },
    { name: 'Fleet Management', icon: 'lucide:truck', group: 'RESOURCES' },
    { name: 'Weight & Dimensions', icon: 'lucide:scale', group: 'RESOURCES' },
  ];

  return (
    <aside className="w-72 shrink-0 border-r border-border bg-card p-4 flex flex-col min-h-screen">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold">
          C
        </div>
        <div>
          <p className="font-heading font-bold">CADNA MART</p>
          <p className="text-xs text-muted-foreground">Logistics Portal</p>
        </div>
      </div>

      <nav className="space-y-6 text-sm flex-1">
        {['OPERATIONS', 'RESOURCES'].map((group) => (
          <div key={group}>
            <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">{group}</p>
            <div className="space-y-1">
              {navItems
                .filter((item) => item.group === group)
                .map((item) => {
                  const isActive = activeTab === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => onTabChange(item.name)}
                      className={`w-full min-h-11 px-3 rounded-lg flex items-center gap-3 text-left transition-colors ${
                        isActive
                          ? 'bg-secondary text-secondary-foreground font-semibold'
                          : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                      }`}
                    >
                      <Icon icon={item.icon} className="text-lg" />
                      {item.name}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-auto rounded-xl bg-secondary p-4">
        <p className="text-xs font-semibold text-secondary-foreground">DATA QUALITY</p>
        <p className="mt-1 font-heading text-lg font-bold text-secondary-foreground">92% catalogue coverage</p>
        <p className="mt-1 text-xs text-muted-foreground">Illustrative data requires source review.</p>
      </div>
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({
  globalSearchQuery,
  onGlobalSearchChange,
  onNotificationClick,
  onProfileClick,
}) => {
  return (
    <header className="h-20 border-b border-border bg-card px-8 flex items-center gap-5">
      <p className="text-sm text-muted-foreground">
        Resources <span className="px-2">/</span>
        <span className="text-foreground font-medium">Weight & Dimensions</span>
      </p>

      <div className="ml-auto h-11 w-80 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <Icon icon="lucide:search" className="text-lg shrink-0" />
        <Input
          type="text"
          placeholder="Search parts, OEM number, vehicle…"
          value={globalSearchQuery}
          onChange={(e) => onGlobalSearchChange(e.target.value)}
          className="w-full bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground"
        />
      </div>

      <button
        onClick={onNotificationClick}
        className="h-11 w-11 border border-border rounded-lg flex items-center justify-center hover:bg-muted/50 transition-colors relative"
      >
        <Icon icon="lucide:bell" className="text-xl text-foreground" />
        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
      </button>

      <button
        onClick={onProfileClick}
        className="h-11 px-3 border border-border rounded-lg flex items-center gap-2 hover:bg-muted/50 transition-colors"
      >
        <div className="h-7 w-7 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-accent-foreground">
          AO
        </div>
        <span className="text-xs font-semibold text-foreground">Ada Okafor</span>
      </button>
    </header>
  );
};

const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  iconColorClass,
  bgColorClass = 'bg-card',
  textColorClass = 'text-foreground',
}) => {
  return (
    <div className={`rounded-xl border border-border p-4 transition-all hover:shadow-sm ${bgColorClass}`}>
      <Icon icon={icon} className={`${iconColorClass} text-xl`} />
      <p className={`mt-3 text-2xl font-heading font-bold ${textColorClass}`}>{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
};

const CatalogueFilters: React.FC<CatalogueFiltersProps> = ({
  reviewOnly,
  tableSearchQuery,
  onTableSearchChange,
  selectedVehicleMake,
  onVehicleMakeChange,
  selectedCategory,
  onCategoryChange,
  selectedFlags,
  onFlagToggle,
  onClearFilters,
}) => {
  const [makeDropdownOpen, setMakeDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  return (
    <div className="p-5 border-b border-border bg-card">
      <div className="flex flex-wrap gap-3">
        {/* Search Input */}
        <div className="h-11 flex-1 min-w-[280px] border border-input rounded-lg px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <Icon icon="lucide:search" className="text-lg shrink-0" />
          <Input
            type="text"
            placeholder="Search Toyota Corolla brake disc, OEM number…"
            value={tableSearchQuery}
            onChange={(e) => onTableSearchChange(e.target.value)}
            className="w-full bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground"
          />
        </div>

        {/* Vehicle Make Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setMakeDropdownOpen(!makeDropdownOpen);
              setCategoryDropdownOpen(false);
            }}
            className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 bg-background hover:bg-muted/50 transition-colors"
          >
            <span>{selectedVehicleMake || 'Vehicle make'}</span>
            <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
          </button>
          {makeDropdownOpen && (
            <div className="absolute left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
              <button
                onClick={() => {
                  onVehicleMakeChange(null);
                  setMakeDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted/50 text-foreground"
              >
                All Makes
              </button>
              {VEHICLE_MAKES.map((make) => (
                <button
                  key={make}
                  onClick={() => {
                    onVehicleMakeChange(make);
                    setMakeDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-muted/50 text-foreground ${
                    selectedVehicleMake === make ? 'bg-secondary font-semibold' : ''
                  }`}
                >
                  {make}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setCategoryDropdownOpen(!categoryDropdownOpen);
              setMakeDropdownOpen(false);
            }}
            className="h-11 px-3 rounded-lg border border-border text-sm flex items-center gap-2 bg-background hover:bg-muted/50 transition-colors"
          >
            <span>{selectedCategory || 'Category'}</span>
            <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
          </button>
          {categoryDropdownOpen && (
            <div className="absolute left-0 mt-1 w-48 bg-card border border-border rounded-lg shadow-lg z-10 py-1">
              <button
                onClick={() => {
                  onCategoryChange(null);
                  setCategoryDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-muted/50 text-foreground"
              >
                All Categories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onCategoryChange(cat);
                    setCategoryDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-muted/50 text-foreground ${
                    selectedCategory === cat ? 'bg-secondary font-semibold' : ''
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clear Filters Button */}
        {(reviewOnly || selectedVehicleMake || selectedCategory || selectedFlags.length > 0 || tableSearchQuery) && (
          <button
            onClick={onClearFilters}
            className="h-11 px-3 rounded-lg border border-dashed border-destructive text-destructive hover:bg-destructive/5 text-sm flex items-center gap-1 transition-colors"
          >
            <Icon icon="lucide:x" />
            Clear Filters
          </button>
        )}
      </div>

      {/* Flags Filter */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground py-2">Flags:</span>
        {ALL_FLAGS.map((flag) => {
          const isSelected = selectedFlags.includes(flag);
          return (
            <button
              key={flag}
              onClick={() => onFlagToggle(flag)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {flag}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const CatalogueTableRow: React.FC<CatalogueTableRowProps> = ({ product, onAction }) => {
  const getStatusBadge = (status: Product['status']) => {
    switch (status) {
      case 'Verified':
        return <span className="inline-block rounded-full bg-emerald-100 text-emerald-800 px-2 py-1 font-semibold text-[10px]">Verified</span>;
      case 'Specified':
        return <span className="inline-block rounded-full bg-blue-100 text-blue-800 px-2 py-1 font-semibold text-[10px]">Specified</span>;
      case 'Review needed':
        return <span className="inline-block rounded-full bg-amber-100 text-amber-800 px-2 py-1 font-semibold text-[10px]">Review needed</span>;
      case 'Unverified':
        return <span className="inline-block rounded-full bg-gray-100 text-gray-600 px-2 py-1 font-semibold text-[10px]">Unverified</span>;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'braking':
        return 'lucide:disc-3';
      case 'electrical':
        return 'lucide:zap';
      case 'body parts':
        return 'lucide:package';
      case 'suspension':
        return 'lucide:activity';
      default:
        return 'lucide:box';
    }
  };

  return (
    <div className="grid grid-cols-12 gap-3 items-center px-5 py-4 text-xs border-t border-border hover:bg-muted/20 transition-colors">
      <div className="col-span-2 flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-secondary flex justify-center items-center text-primary shrink-0">
          <Icon icon={getCategoryIcon(product.category)} className="text-xl" />
        </div>
        <div className="min-w-0">
          <button
            onClick={() => onAction(product)}
            className="font-semibold text-primary hover:underline text-left block truncate"
          >
            {product.name}
          </button>
          <p className="mt-1 text-muted-foreground truncate">Illustrative specification</p>
        </div>
      </div>
      <span className="truncate">{product.category}</span>
      <span className="truncate">{product.vehicle}</span>
      <span className="font-mono truncate">{product.oemNo}</span>
      <span className="truncate">{product.netWeight} / {product.packedWeight}</span>
      <span className="truncate">{product.dimensions}</span>
      <span className="truncate">{product.volWeight}</span>
      <span className="truncate">{product.source}</span>
      <div>{getStatusBadge(product.status)}</div>
      <span className="truncate">{product.updated}</span>
      <div className="text-right">
        <button
          onClick={() => onAction(product)}
          className="font-semibold text-primary hover:underline"
        >
          {product.status === 'Review needed' ? 'Review' : 'Open'}
        </button>
      </div>
    </div>
  );
};

const CatalogueTable: React.FC<CatalogueTableProps> = ({ products, onAction }) => {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[1200px]">
        <div className="grid grid-cols-12 gap-3 bg-muted px-5 py-3 text-xs font-semibold text-muted-foreground">
          <span className="col-span-2">PRODUCT</span>
          <span>CATEGORY</span>
          <span>VEHICLE</span>
          <span>OEM NO.</span>
          <span>NET / PACKED</span>
          <span>DIMENSIONS</span>
          <span>VOL. WT.</span>
          <span>SOURCE</span>
          <span>STATUS</span>
          <span>UPDATED</span>
          <span className="text-right">ACTION</span>
        </div>
        {products.length > 0 ? (
          products.map((product) => (
            <CatalogueTableRow key={product.id} product={product} onAction={onAction} />
          ))
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            <Icon icon="lucide:search-code" className="text-4xl mx-auto mb-2 text-muted-foreground/50" />
            <p className="font-medium">No products found matching the filters.</p>
            <p className="text-xs mt-1">Try adjusting your search query or filter selections.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="p-5 border-t border-border flex justify-between items-center bg-card">
      <p className="text-sm text-muted-foreground">
        Showing {totalItems > 0 ? `${startItem}–${endItem}` : '0'} of {totalItems} illustrative product specifications
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-9 px-3 rounded-lg border border-border text-sm hover:bg-muted/50 disabled:opacity-50 disabled:pointer-events-none transition-colors"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-9 w-9 rounded-lg text-sm transition-colors ${
              currentPage === page
                ? 'bg-primary text-primary-foreground font-semibold'
                : 'border border-border hover:bg-muted/50'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="h-9 px-3 rounded-lg border border-border text-sm hover:bg-muted/50 disabled:opacity-50 disabled:pointer-events-none transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onSave }) => {
  const [netWeight, setNetWeight] = useState('');
  const [packedWeight, setPackedWeight] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [status, setStatus] = useState<Product['status']>('Verified');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (product) {
      setNetWeight(product.netWeight);
      setPackedWeight(product.packedWeight);
      setDimensions(product.dimensions);
      setStatus(product.status);
    }
  }, [product]);

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      onSave({
        ...product,
        netWeight,
        packedWeight,
        dimensions,
        status,
        updated: 'Today',
      });
      setIsSaving(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Product Specifications">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg overflow-hidden shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <div>
            <h3 className="font-heading font-bold text-lg text-foreground">Product Specifications</h3>
            <p className="text-xs text-muted-foreground mt-1">ID: {product.id} • OEM: {product.oemNo}</p>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">PRODUCT NAME</label>
            <p className="text-sm font-medium text-foreground">{product.name}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">CATEGORY</label>
              <p className="text-sm text-foreground">{product.category}</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">VEHICLE</label>
              <p className="text-sm text-foreground">{product.vehicle}</p>
            </div>
          </div>

          <hr className="border-border" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">NET WEIGHT</label>
              <Input
                type="text"
                value={netWeight}
                onChange={(e) => setNetWeight(e.target.value)}
                className="w-full h-10 px-3 border border-input rounded-lg text-sm bg-background focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">PACKED WEIGHT</label>
              <Input
                type="text"
                value={packedWeight}
                onChange={(e) => setPackedWeight(e.target.value)}
                className="w-full h-10 px-3 border border-input rounded-lg text-sm bg-background focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">DIMENSIONS (L × W × H cm)</label>
            <Input
              type="text"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              className="w-full h-10 px-3 border border-input rounded-lg text-sm bg-background focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">VERIFICATION STATUS</label>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value as Product['status'])}
              className="w-full h-10 px-3 border border-input rounded-lg text-sm bg-background focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="Verified">Verified</option>
              <option value="Specified">Specified</option>
              <option value="Review needed">Review needed</option>
              <option value="Unverified">Unverified</option>
            </Select>
          </div>

          <div className="pt-4 border-t border-border flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Icon icon="lucide:loader-2" className="animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================

const WeightCatalogue: React.FC = () => {
  // State variables
  const [activeTab, setActiveTab] = useState('Weight & Dimensions');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [tableSearchQuery, setTableSearchQuery] = useState('');
  const [selectedVehicleMake, setSelectedVehicleMake] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [reviewOnly, setReviewOnly] = useState(false);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const itemsPerPage = 5;

  // Handlers
  const handleSidebarNav = (tab: string) => {
    setActiveTab(tab);
    showToast(`Navigated to ${tab}`);
  };

  const handleGlobalSearch = (query: string) => {
    setGlobalSearchQuery(query);
    setCurrentPage(1);
  };

  const handleTableSearch = (query: string) => {
    setTableSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFlagToggle = (flag: string) => {
    setSelectedFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]
    );
    setCurrentPage(1);
  };

  const resetFilters = (showReviewQueue: boolean) => {
    setReviewOnly(showReviewQueue);
    setGlobalSearchQuery('');
    setTableSearchQuery('');
    setSelectedVehicleMake(null);
    setSelectedCategory(null);
    setSelectedFlags([]);
    setCurrentPage(1);
    showToast(showReviewQueue ? 'Showing products needing review' : 'Filters cleared');
  };

  const handleExportCatalogue = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      showToast('Catalogue exported successfully as CSV!');
    }, 1500);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowAction = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleSaveProduct = (updatedProduct: Product) => {
    if (reviewOnly) setCurrentPage(1);
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    showToast(`Successfully updated ${updatedProduct.name}`);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Filtered Products Logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (reviewOnly && product.status !== 'Review needed') return false;
      // Global Search
      if (globalSearchQuery) {
        const query = globalSearchQuery.toLowerCase();
        const matchesGlobal =
          product.name.toLowerCase().includes(query) ||
          product.oemNo.toLowerCase().includes(query) ||
          product.vehicle.toLowerCase().includes(query);
        if (!matchesGlobal) return false;
      }

      // Table Search
      if (tableSearchQuery) {
        const query = tableSearchQuery.toLowerCase();
        const matchesTable =
          product.name.toLowerCase().includes(query) ||
          product.oemNo.toLowerCase().includes(query) ||
          product.vehicle.toLowerCase().includes(query);
        if (!matchesTable) return false;
      }

      // Vehicle Make Filter
      if (selectedVehicleMake && product.make !== selectedVehicleMake) {
        return false;
      }

      // Category Filter
      if (selectedCategory && product.category !== selectedCategory) {
        return false;
      }

      // Flags Filter
      if (selectedFlags.length > 0) {
        const hasAllFlags = selectedFlags.every((flag) => product.flags.includes(flag));
        if (!hasAllFlags) return false;
      }

      return true;
    });
  }, [products, reviewOnly, globalSearchQuery, tableSearchQuery, selectedVehicleMake, selectedCategory, selectedFlags]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  // Stats calculation
  const stats = useMemo(() => {
    return {
      total: products.length,
      verified: products.filter((p) => p.status === 'Verified').length,
      estimated: products.filter((p) => p.status === 'Specified').length,
      missing: products.filter((p) => p.status === 'Unverified').length,
      review: products.filter((p) => p.status === 'Review needed').length,
    };
  }, [products]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      <ThemeStyles />

      {/* Toast Notification */}
      {toastMessage && (
        <NotificationRegion className="fixed bottom-5 right-5 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5">
          <Icon icon="lucide:info" className="text-primary text-lg" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </NotificationRegion>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={handleSidebarNav} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden">
          <Header
            globalSearchQuery={globalSearchQuery}
            onGlobalSearchChange={handleGlobalSearch}
            onNotificationClick={() => showToast('No new notifications')}
            onProfileClick={() => showToast('Profile settings coming soon')}
          />

          <div className="p-8 max-w-[1440px]">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-7 gap-4">
              <div>
                <p className="text-sm font-semibold text-primary">SHIPPING SPECIFICATIONS</p>
                <h1 className="mt-1 text-2xl font-heading font-bold text-balance">Weight Catalogue</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Maintain reliable auto-parts measurements for pricing, capacity and safe handling. All values shown are illustrative.
                </p>
              </div>
              <div className="flex gap-3 shrink-0">
                <button
                  onClick={handleExportCatalogue}
                  disabled={isExporting}
                  className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold flex gap-2 items-center bg-card hover:bg-muted/50 transition-colors disabled:opacity-50"
                >
                  {isExporting ? (
                    <>
                      <Icon icon="lucide:loader-2" className="animate-spin text-lg" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Icon icon="lucide:download" className="text-lg" />
                      Export catalogue
                    </>
                  )}
                </button>
                <button
                  aria-pressed={reviewOnly}
                  onClick={() => resetFilters(!reviewOnly)}
                  className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md flex gap-2 items-center hover:bg-primary/90 transition-colors"
                >
                  <Icon icon="lucide:clipboard-check" className="text-lg" />
                  {reviewOnly ? 'Show full catalogue' : 'Review queue'}
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <section className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <StatCard
                icon="lucide:layers"
                value={stats.total.toString()}
                label="Total catalogue products"
                iconColorClass="text-primary"
              />
              <StatCard
                icon="lucide:circle-check"
                value={stats.verified.toString()}
                label="Physically verified"
                iconColorClass="text-tertiary"
              />
              <StatCard
                icon="lucide:sparkles"
                value={stats.estimated.toString()}
                label="System estimated"
                iconColorClass="text-primary"
              />
              <StatCard
                icon="lucide:box"
                value={stats.missing.toString()}
                label="Missing dimensions"
                iconColorClass="text-destructive"
              />
              <StatCard
                icon="lucide:circle-alert"
                value={stats.review.toString()}
                label="Requiring review"
                iconColorClass="text-destructive"
                bgColorClass="bg-accent"
                textColorClass="text-accent-foreground"
              />
            </section>

            {/* Catalogue Table Section */}
            <section className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
              <CatalogueFilters
                reviewOnly={reviewOnly}
                tableSearchQuery={tableSearchQuery}
                onTableSearchChange={handleTableSearch}
                selectedVehicleMake={selectedVehicleMake}
                onVehicleMakeChange={(make) => { setSelectedVehicleMake(make); setCurrentPage(1); }}
                selectedCategory={selectedCategory}
                onCategoryChange={(category) => { setSelectedCategory(category); setCurrentPage(1); }}
                selectedFlags={selectedFlags}
                onFlagToggle={handleFlagToggle}
                onClearFilters={() => resetFilters(false)}
              />

              <CatalogueTable products={paginatedProducts} onAction={handleRowAction} />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredProducts.length}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            </section>
          </div>
        </main>
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSave={handleSaveProduct}
      />
    </div>
  );
};

export default WeightCatalogue;