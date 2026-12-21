import { Modal } from '../components/ui';
import { Input, Badge, Table, Textarea, Select } from '../components/ui';
import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---
interface Note {
  author: string;
  time: string;
  text: string;
}

interface SidebarProps {
  collapsed: boolean;
  toggle: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  userDropdownOpen: boolean;
  setUserDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface ShipmentHeaderProps {
  onReportIssue: () => void;
  onViewTracking: () => void;
  onViewPOD: () => void;
}

interface OperationalNotesProps {
  notes: Note[];
  onAddNoteClick: () => void;
}

interface StatusCardsGridProps {
  onReschedulePickup: () => void;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AddNoteModalProps extends ModalProps {
  onAdd: (text: string) => void;
}

// --- HELPER SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ collapsed, toggle, activeNav, setActiveNav }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Orders & Shipments', icon: 'lucide:package' },
    { name: 'Delivery Planning', icon: 'lucide:calendar' },
    { name: 'Pickup Management', icon: 'lucide:map-pin' },
    { name: 'Route Optimization', icon: 'lucide:route' },
    { name: 'Live Tracking', icon: 'lucide:activity' },
  ];

  const serviceItems = [
    { name: 'Delivery Exceptions', icon: 'lucide:circle-alert' },
    { name: 'Returns & Reverse Logistics', icon: 'lucide:refresh-cw' },
  ];

  return (
    <aside className={`${collapsed ? 'w-20' : 'w-72'} shrink-0 border-r border-border bg-card px-4 py-5 flex flex-col transition-all duration-300 h-screen sticky top-0 overflow-y-auto`}>
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-lg shadow-md shrink-0">
          C
        </div>
        {!collapsed && (
          <div className="transition-opacity duration-200">
            <p className="font-heading font-bold tracking-tight text-foreground">CADNA MART</p>
            <p className="text-xs text-muted-foreground">Logistics Portal</p>
          </div>
        )}
        <button 
          onClick={toggle} 
          className="ml-auto h-9 w-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
          aria-label="Toggle Sidebar"
        >
          <Icon icon={collapsed ? "lucide:panel-left-open" : "lucide:panel-left-close"} className="text-lg" />
        </button>
      </div>

      <nav className="space-y-6 text-sm flex-1">
        <div>
          {!collapsed && <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">OPERATIONS</p>}
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 transition-colors ${
                  activeNav === item.name
                    ? 'bg-secondary text-secondary-foreground font-semibold'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <Icon icon={item.icon} className="text-lg shrink-0" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </button>
            ))}
          </div>
        </div>

        <div>
          {!collapsed && <p className="px-3 mb-2 text-xs font-semibold tracking-wider text-muted-foreground">SERVICE MANAGEMENT</p>}
          <div className="space-y-1">
            {serviceItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`w-full min-h-10 rounded-lg px-3 flex items-center gap-3 transition-colors ${
                  activeNav === item.name
                    ? 'bg-secondary text-secondary-foreground font-semibold'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <Icon icon={item.icon} className="text-lg shrink-0" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {!collapsed && (
        <div className="mt-auto rounded-xl bg-secondary p-4 transition-opacity duration-200">
          <p className="text-xs text-secondary-foreground font-semibold">ASSIGNMENT STATUS</p>
          <p className="font-heading text-lg font-bold text-secondary-foreground mt-1">Route 12 active</p>
          <p className="mt-1 text-xs text-muted-foreground">Live location refreshed 1 min ago</p>
        </div>
      )}
    </aside>
  );
};

const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery, userDropdownOpen, setUserDropdownOpen }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setUserDropdownOpen]);

  return (
    <header className="h-20 px-8 border-b border-border bg-card flex items-center justify-between gap-6 sticky top-0 z-10">
      <div className="text-sm text-muted-foreground flex items-center gap-1">
        <span className="font-medium text-primary cursor-pointer hover:underline">Orders &amp; Shipments</span>
        <span className="px-2">/</span>
        <span className="text-foreground font-medium">CM-LAG-2184</span>
      </div>

      <div className="flex items-center gap-4 flex-1 justify-end">
        <div className="w-80 h-11 rounded-lg border border-input px-3 flex items-center gap-2 text-muted-foreground bg-background focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
          <Icon icon="lucide:search" className="text-lg shrink-0" />
          <Input
            type="text"
            placeholder="Search shipments, orders, customers…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <button className="h-11 w-11 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors relative">
          <Icon icon="lucide:bell" className="text-xl" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="h-11 px-3 rounded-lg border border-border flex items-center gap-2 hover:bg-muted transition-colors"
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
              alt="Ada Okafor"
              className="h-7 w-7 rounded-full object-cover"
            />
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-foreground">Ada Okafor</p>
              <p className="text-xs text-muted-foreground">Logistics Manager</p>
            </div>
            <Icon icon="lucide:chevron-down" className="text-muted-foreground" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-1 z-20">
              <a href="#profile" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">Your Profile</a>
              <a href="#settings" className="block px-4 py-2 text-sm text-foreground hover:bg-muted">Settings</a>
              <hr className="border-border my-1" />
              <a href="#logout" className="block px-4 py-2 text-sm text-destructive hover:bg-muted">Sign out</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const ShipmentHeader: React.FC<ShipmentHeaderProps> = ({ onReportIssue, onViewTracking, onViewPOD }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
      <div>
        <button className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline">
          <Icon icon="lucide:arrow-left" className="text-base" />
          All shipments
        </button>
        <div className="mt-3 flex items-center gap-3">
          <h1 className="text-2xl font-heading font-bold text-foreground">CM-LAG-2184</h1>
          <span className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-sm font-semibold">
            In transit
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Consolidated customer shipment · Parent order <span className="font-semibold text-foreground">#CM-98421</span> · Created 18 Nov, 08:14 WAT
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onReportIssue}
          className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
        >
          <Icon icon="lucide:circle-alert" className="text-lg text-destructive" />
          Report issue
        </button>
        <button
          onClick={onViewTracking}
          className="min-h-11 px-4 rounded-lg border border-border text-sm font-semibold flex items-center gap-2 hover:bg-muted transition-colors text-foreground"
        >
          <Icon icon="lucide:map-pin" className="text-lg text-primary" />
          View tracking
        </button>
        <button
          onClick={onViewPOD}
          className="min-h-11 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow-md flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Icon icon="lucide:eye" className="text-lg" />
          View proof of delivery
        </button>
      </div>
    </div>
  );
};

const ShipmentSummary: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <p className="text-xs font-semibold text-muted-foreground tracking-wider">SHIPMENT SUMMARY</p>
          <h2 className="mt-2 text-lg font-heading font-semibold text-foreground">Lekki Phase 1 consolidated delivery</h2>
          <p className="mt-1 text-sm text-muted-foreground">3 seller orders collected into one customer delivery.</p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs text-muted-foreground">Estimated arrival</p>
          <p className="mt-1 text-2xl font-heading font-bold text-foreground">12:45 WAT</p>
          <p className="mt-1 text-xs text-success font-semibold">On schedule · 18 min buffer</p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Packages</p>
          <p className="mt-1 font-heading text-xl font-bold text-foreground">14</p>
        </div>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Packed weight</p>
          <p className="mt-1 font-heading text-xl font-bold text-foreground">126 kg</p>
        </div>
        <div className="rounded-lg bg-muted p-4">
          <p className="text-xs text-muted-foreground">Package volume</p>
          <p className="mt-1 font-heading text-xl font-bold text-foreground">0.82 m³</p>
        </div>
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs text-secondary-foreground font-semibold">Delivery charge</p>
          <p className="mt-1 font-heading text-xl font-bold text-secondary-foreground">₦8,750</p>
        </div>
      </div>
    </div>
  );
};

const ServiceLevelCard: React.FC = () => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-6 shadow-md flex flex-col justify-between h-full">
      <div>
        <p className="text-xs font-semibold opacity-80 tracking-wider">SERVICE LEVEL</p>
        <p className="mt-2 text-lg font-heading font-bold">Same-day consolidated</p>
        <p className="mt-2 text-sm opacity-80">Pickup by 10:00 · Deliver by 13:00</p>
      </div>
      <div className="mt-5 border-t border-background/20 pt-4">
        <p className="text-xs opacity-80">Payment status</p>
        <p className="mt-1 text-sm font-semibold">Paid · ₦186,400 order value</p>
      </div>
    </div>
  );
};

const CustomerDeliveryCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Customer &amp; delivery</h2>
          <p className="mt-1 text-sm text-muted-foreground">Final recipient and drop-off requirements.</p>
        </div>
        <Icon icon="lucide:map-pin" className="text-primary text-xl" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5 text-sm">
        <div>
          <p className="text-xs font-semibold text-muted-foreground tracking-wider">CUSTOMER</p>
          <p className="mt-2 font-semibold text-foreground">Chinwe Nwosu</p>
          <p className="mt-1 text-muted-foreground">+234 803 614 8821</p>
          <p className="text-muted-foreground">chinwe.nwosu@cadnamart.ng</p>
        </div>
        <div>
          <p className="text-xs font-semibold text-muted-foreground tracking-wider">DELIVERY ADDRESS</p>
          <p className="mt-2 font-semibold text-foreground">14 Fola Osibo Street, Lekki Phase 1</p>
          <p className="mt-1 text-muted-foreground">Eti-Osa, Lagos · 105102</p>
          <p className="mt-3 text-xs text-foreground bg-muted p-2 rounded border border-border">
            <span className="font-semibold">Instructions:</span> Call at gate; reception accepts delivery after 12:00.
          </p>
        </div>
      </div>
    </div>
  );
};

const MultiVendorCollection: React.FC = () => {
  const vendors = [
    {
      name: 'Okey Auto Parts',
      address: '12 Opebi Road, Ikeja · SO-98421-A',
      contact: '+234 809 212 0451\nChukwudi O.',
      products: 'Brake discs × 4\nHub bearings × 2',
      package: '52 kg\n80 × 55 × 42 cm',
      status: 'Collected',
      time: '09:11',
    },
    {
      name: 'Rex Suspension Hub',
      address: '7 Diya Street, Gbagada · SO-98421-B',
      contact: '+234 802 458 9190\nBisi A.',
      products: 'Shock absorbers × 4\nStrut mounts × 4',
      package: '44 kg\n72 × 46 × 38 cm',
      status: 'Collected',
      time: '09:42',
    },
    {
      name: 'Yaba Battery & Filters',
      address: '31 Herbert Macaulay Way, Yaba · SO-98421-C',
      contact: '+234 806 774 5027\nAmaka N.',
      products: 'Oil filters × 6\nBattery 75Ah × 1',
      package: '30 kg\n60 × 42 × 34 cm',
      status: 'Collected',
      time: '10:06',
    },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Multi-vendor collection</h2>
          <p className="mt-1 text-sm text-muted-foreground">One parent order → three seller orders → this consolidated shipment.</p>
        </div>
        <Badge className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold shrink-0">
          3 of 3 collected
        </Badge>
      </div>
      <div className="mt-5 rounded-lg border border-border overflow-x-auto">
        <Table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-muted text-xs font-semibold text-muted-foreground border-b border-border">
              <th className="px-4 py-3 w-1/3">SELLER / PICKUP</th>
              <th className="px-4 py-3">CONTACT</th>
              <th className="px-4 py-3">PRODUCTS</th>
              <th className="px-4 py-3">PACKAGE</th>
              <th className="px-4 py-3">READINESS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs">
            {vendors.map((vendor, idx) => (
              <tr key={idx} className="hover:bg-muted/50 transition-colors">
                <td className="px-4 py-4">
                  <p className="font-semibold text-foreground">{vendor.name}</p>
                  <p className="mt-1 text-muted-foreground">{vendor.address}</p>
                </td>
                <td className="px-4 py-4 whitespace-pre-line text-muted-foreground">
                  {vendor.contact}
                </td>
                <td className="px-4 py-4 whitespace-pre-line text-muted-foreground">
                  {vendor.products}
                </td>
                <td className="px-4 py-4 whitespace-pre-line text-muted-foreground">
                  {vendor.package}
                </td>
                <td className="px-4 py-4">
                  <span className="inline-block rounded-full bg-success/10 text-success px-2 py-1 font-semibold">
                    {vendor.status}
                  </span>
                  <p className="mt-2 text-muted-foreground">{vendor.time}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

const OperationalNotes: React.FC<OperationalNotesProps> = ({ notes, onAddNoteClick }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Operational notes</h2>
          <p className="mt-1 text-sm text-muted-foreground">Shared dispatch and driver context.</p>
        </div>
        <button
          onClick={onAddNoteClick}
          className="text-primary text-sm font-semibold hover:underline"
        >
          Add note
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {notes.map((note, idx) => (
          <div key={idx} className="rounded-lg bg-secondary p-4 border border-primary/10">
            <p className="text-sm font-semibold text-secondary-foreground">
              {note.author} · {note.time}
            </p>
            <p className="mt-1 text-sm text-secondary-foreground/90">
              {note.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const RouteAssignment: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Route &amp; assignment</h2>
      <div className="mt-4 space-y-4">
        <div className="flex gap-3 items-center">
          <div className="h-10 w-10 rounded-lg bg-secondary text-primary flex items-center justify-center shrink-0">
            <Icon icon="lucide:truck" className="text-lg" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Michael Eze · Van 12</p>
            <p className="text-xs text-muted-foreground mt-1">Toyota Hiace · 76% capacity</p>
          </div>
        </div>
        <div className="rounded-lg bg-muted p-3 text-sm">
          <p className="font-semibold text-foreground">Route LAG-LEK-07</p>
          <p className="mt-1 text-xs text-muted-foreground">Ikeja → Gbagada → Yaba → Lekki Phase 1</p>
          <p className="mt-2 text-xs text-primary font-semibold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Live tracking enabled
          </p>
        </div>
      </div>
    </div>
  );
};

const ChargeBreakdown: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Charge breakdown</h2>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Base route charge</span>
          <span className="text-foreground">₦6,200</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Weight surcharge</span>
          <span className="text-foreground">₦1,450</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Consolidation handling</span>
          <span className="text-foreground">₦1,600</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between font-semibold text-foreground">
          <span>Total delivery charge</span>
          <span>₦9,250</span>
        </div>
        <p className="text-xs text-success font-semibold bg-success/10 p-2 rounded">
          Customer discount −₦500 applied
        </p>
      </div>
    </div>
  );
};

const ShipmentActivity: React.FC = () => {
  const activities = [
    { title: 'Out for delivery', desc: 'Departed Yaba consolidation hub', time: '10:24', color: 'bg-success' },
    { title: 'Final pickup confirmed', desc: 'Yaba Battery & Filters', time: '10:06', color: 'bg-primary' },
    { title: 'Driver assigned', desc: 'Michael Eze / Van 12', time: '08:38', color: 'bg-primary' },
    { title: 'Shipment planned', desc: 'Route LAG-LEK-07 created', time: '08:21', color: 'bg-muted-foreground' },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-heading font-semibold text-foreground">Shipment activity</h2>
      <div className="mt-4 space-y-4 relative before:absolute before:bottom-2 before:top-2 before:left-[5px] before:w-0.5 before:bg-border">
        {activities.map((act, idx) => (
          <div key={idx} className="flex gap-3 relative">
            <span className={`h-2.5 w-2.5 mt-1.5 rounded-full ${act.color} shrink-0 z-10`}></span>
            <div>
              <p className="text-sm font-semibold text-foreground">{act.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{act.time} · {act.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatusCardsGrid: React.FC<StatusCardsGridProps> = ({ onReschedulePickup }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
            <Icon icon="lucide:loader" className="text-primary text-lg animate-spin" />
          </div>
          <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">Loading tracking</h2>
          <p className="mt-1 text-sm text-muted-foreground">Vehicle location may take a few seconds to refresh.</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <div className="h-9 w-9 rounded-lg bg-accent flex items-center justify-center">
            <Icon icon="lucide:circle-alert" className="text-destructive text-lg" />
          </div>
          <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">Issue state</h2>
          <p className="mt-1 text-sm text-muted-foreground">If collection fails, reschedule pickup and notify the customer.</p>
        </div>
        <button
          onClick={onReschedulePickup}
          className="mt-4 text-sm font-semibold text-primary hover:underline self-start"
        >
          Reschedule pickup
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
        <div>
          <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center">
            <Icon icon="lucide:lock" className="text-primary text-lg" />
          </div>
          <h2 className="mt-4 text-lg font-heading font-semibold text-foreground">Permission restricted</h2>
          <p className="mt-1 text-sm text-muted-foreground">Only finance administrators can amend delivery charges.</p>
        </div>
      </div>
    </section>
  );
};

// --- MODALS ---

const AddNoteModal: React.FC<AddNoteModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [text, setText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
      onClose();
    }
  };

  return (
    <Modal onClose={onClose} label="Add Operational Note">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-xl">
        <h3 className="text-lg font-heading font-bold text-foreground mb-4">Add Operational Note</h3>
        <form onSubmit={handleSubmit}>
          <Textarea
            className="w-full h-32 p-3 border border-input rounded-lg bg-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
            placeholder="Type operational note here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
            >
              Add Note
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const ReportIssueModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [issueType, setIssueType] = useState('delay');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Issue reported successfully.');
      onClose();
    }, 1200);
  };

  return (
    <Modal onClose={onClose} label="Report Delivery Exception">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-xl">
        <h3 className="text-lg font-heading font-bold text-foreground mb-4">Report Delivery Exception</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">ISSUE TYPE</label>
            <Select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              className="w-full p-2.5 border border-input rounded-lg bg-background text-foreground text-sm focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="delay">Traffic / Delay</option>
              <option value="damage">Package Damaged</option>
              <option value="missing">Missing Item</option>
              <option value="customer_unavailable">Customer Unavailable</option>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">DESCRIPTION</label>
            <Textarea
              className="w-full h-24 p-3 border border-input rounded-lg bg-background text-foreground text-sm focus:ring-2 focus:ring-primary outline-none resize-none"
              placeholder="Provide details about the exception..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Icon icon="lucide:loader" className="animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Report'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

const TrackingModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Live Route Tracking">
      <div className="bg-card border border-border rounded-xl max-w-2xl w-full p-6 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Live Route Tracking</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>
        <div className="bg-muted rounded-lg h-80 flex flex-col items-center justify-center border border-border relative overflow-hidden">
          {/* Mock Map Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#5B35F5_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <Icon icon="lucide:map" className="text-6xl text-primary/40 mb-3 z-10" />
          <p className="text-sm font-semibold text-foreground z-10">Route LAG-LEK-07 Live Map</p>
          <p className="text-xs text-muted-foreground mt-1 z-10">Driver Michael Eze is currently near Gbagada</p>
          <div className="mt-4 flex gap-2 z-10">
            <Badge className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full font-semibold">
              Speed: 42 km/h
            </Badge>
            <Badge className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-semibold">
              ETA: 12:45 WAT
            </Badge>
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
          >
            Close Map
          </button>
        </div>
      </div>
    </Modal>
  );
};

const PodModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} label="Proof of Delivery (POD)">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Proof of Delivery (POD)</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="border border-border rounded-lg p-4 bg-muted">
            <p className="text-xs font-semibold text-muted-foreground mb-2">RECIPIENT SIGNATURE</p>
            <div className="h-24 bg-background border border-input rounded flex items-center justify-center text-muted-foreground italic text-sm">
              Pending delivery completion
            </div>
          </div>
          <div className="border border-border rounded-lg p-4 bg-muted">
            <p className="text-xs font-semibold text-muted-foreground mb-2">DELIVERY PHOTO</p>
            <div className="h-32 bg-background border border-input rounded flex items-center justify-center text-muted-foreground text-sm">
              No photo uploaded yet
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

const RescheduleModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('morning');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Pickup successfully rescheduled.');
      onClose();
    }, 1200);
  };

  return (
    <Modal onClose={onClose} label="Reschedule Pickup">
      <div className="bg-card border border-border rounded-xl max-w-md w-full p-6 shadow-xl">
        <h3 className="text-lg font-heading font-bold text-foreground mb-4">Reschedule Pickup</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">NEW DATE</label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-2.5 border border-input rounded-lg bg-background text-foreground text-sm focus:ring-2 focus:ring-primary outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">PREFERRED TIME SLOT</label>
            <Select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full p-2.5 border border-input rounded-lg bg-background text-foreground text-sm focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="morning">Morning (08:00 - 12:00)</option>
              <option value="afternoon">Afternoon (12:00 - 16:00)</option>
              <option value="evening">Evening (16:00 - 18:00)</option>
            </Select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Icon icon="lucide:loader" className="animate-spin" />
                  Rescheduling...
                </>
              ) : (
                'Confirm Reschedule'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---

const ShipmentRecord: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [activeNavigation, setActiveNavigation] = useState('Orders & Shipments');

  const [operationalNotes, setOperationalNotes] = useState<Note[]>([
    {
      author: 'Dispatch team',
      time: '10:12',
      text: 'All seller packages verified against the manifest. Keep battery upright; customer requested a call on approach.',
    },
  ]);

  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false);
  const [isReportIssueModalOpen, setIsReportIssueModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isPodModalOpen, setIsPodModalOpen] = useState(false);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  const handleAddNote = (text: string) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    setOperationalNotes([
      ...operationalNotes,
      {
        author: 'Ada Okafor (You)',
        time: timeString,
        text,
      },
    ]);
  };

  return (
    <div className="min-h-screen w-full bg-background flex text-foreground">
      <Sidebar
        collapsed={sidebarCollapsed}
        toggle={toggleSidebar}
        activeNav={activeNavigation}
        setActiveNav={setActiveNavigation}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          userDropdownOpen={userDropdownOpen}
          setUserDropdownOpen={setUserDropdownOpen}
        />

        <main className="flex-1 p-4 md:p-8 max-w-[1440px] mx-auto w-full space-y-6 overflow-y-auto">
          <ShipmentHeader
            onReportIssue={() => setIsReportIssueModalOpen(true)}
            onViewTracking={() => setIsTrackingModalOpen(true)}
            onViewPOD={() => setIsPodModalOpen(true)}
          />

          <section className="grid grid-cols-1 lg:grid-cols-4 gap-5">
            <div className="lg:col-span-3">
              <ShipmentSummary />
            </div>
            <div className="lg:col-span-1">
              <ServiceLevelCard />
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-5">
              <CustomerDeliveryCard />
              <MultiVendorCollection />
              <OperationalNotes
                notes={operationalNotes}
                onAddNoteClick={() => setIsAddNoteModalOpen(true)}
              />
            </div>

            <div className="space-y-5">
              <RouteAssignment />
              <ChargeBreakdown />
              <ShipmentActivity />
            </div>
          </section>

          <StatusCardsGrid onReschedulePickup={() => setIsRescheduleModalOpen(true)} />
        </main>
      </div>

      {/* Modals */}
      <AddNoteModal
        isOpen={isAddNoteModalOpen}
        onClose={() => setIsAddNoteModalOpen(false)}
        onAdd={handleAddNote}
      />
      <ReportIssueModal
        isOpen={isReportIssueModalOpen}
        onClose={() => setIsReportIssueModalOpen(false)}
      />
      <TrackingModal
        isOpen={isTrackingModalOpen}
        onClose={() => setIsTrackingModalOpen(false)}
      />
      <PodModal
        isOpen={isPodModalOpen}
        onClose={() => setIsPodModalOpen(false)}
      />
      <RescheduleModal
        isOpen={isRescheduleModalOpen}
        onClose={() => setIsRescheduleModalOpen(false)}
      />
    </div>
  );
};

export default ShipmentRecord;