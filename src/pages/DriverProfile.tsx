import { Modal } from '../components/ui';
import { Badge, Textarea, Input, Select } from '../components/ui';
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

// --- TYPES & INTERFACES ---

interface DriverProfileData {
  name: string;
  id: string;
  role: string;
  route: string;
  phone: string;
  verified: boolean;
  heavyCargoCertified: boolean;
  status: 'On assignment' | 'Available' | 'Off duty';
}

interface DispatchData {
  id: string;
  vehicle: string;
  location: string;
}

interface NoteItem {
  date: string;
  title: string;
  content: string;
}

interface SidebarProps {
  activeNavigation: string;
  onNavigate: (nav: string) => void;
}

interface HeaderProps {
  onEdit: () => void;
  onAssign: () => void;
}

interface DriverHeroCardProps {
  profile: DriverProfileData;
  dispatch: DispatchData;
}

interface ContactVerificationCardProps {
  profile: DriverProfileData;
}

interface AvailabilityHistoryCardProps {
  onViewAll: () => void;
}

interface IncidentsNotesCardProps {
  notesList: NoteItem[];
  operationalNote: string;
  onNoteChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSaveNote: (e: React.FormEvent) => void;
  isSaving: boolean;
}

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: DriverProfileData;
  onSave: (updatedProfile: DriverProfileData) => void;
}

interface AssignDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  dispatch: DispatchData;
  onSave: (updatedDispatch: DispatchData) => void;
}

// --- SUB-COMPONENTS ---

const Sidebar: React.FC<SidebarProps> = ({ activeNavigation, onNavigate }) => {
  const navItems = [
    { name: 'Overview', icon: 'lucide:layout-dashboard' },
    { name: 'Drivers', icon: 'lucide:user' },
    { name: 'Fleet Management', icon: 'lucide:truck' },
    { name: 'Capacity Planning', icon: 'lucide:chart-bar' },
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
        {navItems.map((item) => {
          const isActive = activeNavigation === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full min-h-11 rounded-lg px-3 flex items-center gap-3 font-semibold transition-colors text-left ${
                isActive
                  ? 'bg-secondary text-secondary-foreground'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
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

const Header: React.FC<HeaderProps> = ({ onEdit, onAssign }) => {
  return (
    <header className="h-20 border-b border-border bg-card px-7 flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        <span className="text-primary font-medium cursor-pointer hover:underline">Driver directory</span>
        <span className="px-2">/</span>
        <span className="text-foreground font-medium">Michael Eze</span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted/50 transition-colors cursor-pointer"
        >
          Edit record
        </button>
        <button
          onClick={onAssign}
          className="min-h-11 rounded-lg bg-primary text-primary-foreground px-4 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
        >
          Assign dispatch
        </button>
      </div>
    </header>
  );
};

const DriverHeroCard: React.FC<DriverHeroCardProps> = ({ profile, dispatch }) => {
  return (
    <div className="rounded-xl bg-primary text-primary-foreground p-6 shadow-theme">
      <div className="flex flex-col md:flex-row items-start gap-5">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200"
          alt={profile.name}
          className="h-20 w-20 rounded-xl object-cover border-2 border-card"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold opacity-80">DRIVER PROFILE · ILLUSTRATIVE RECORD</p>
          <h1 className="mt-1 text-2xl font-heading font-bold flex items-center gap-2">
            {profile.name} <span className="text-base font-sans font-semibold opacity-80">· {profile.id}</span>
          </h1>
          <p className="mt-2 text-sm opacity-80">
            {profile.role} · {profile.route} · {profile.phone}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {profile.verified && (
              <Badge className="rounded-full bg-card text-primary px-3 py-1 text-xs font-semibold flex items-center gap-1">
                <Icon icon="lucide:check-circle" className="w-3 h-3" /> Identity verified
              </Badge>
            )}
            {profile.heavyCargoCertified && (
              <Badge className="rounded-full bg-card text-primary px-3 py-1 text-xs font-semibold flex items-center gap-1">
                <Icon icon="lucide:shield" className="w-3 h-3" /> Heavy cargo certified
              </Badge>
            )}
            <Badge className="rounded-full bg-card text-primary px-3 py-1 text-xs font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {profile.status}
            </Badge>
          </div>
        </div>
        <div className="rounded-xl bg-card text-foreground p-4 min-w-[220px] shadow-sm self-stretch md:self-auto flex flex-col justify-between">
          <div>
            <p className="text-xs text-muted-foreground font-bold tracking-wider">CURRENT DISPATCH</p>
            <p className="mt-1 font-heading font-bold text-primary">{dispatch.id}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {dispatch.vehicle} · {dispatch.location}
            </p>
          </div>
          <button 
            onClick={() => alert(`Opening dispatch details for ${dispatch.id}`)}
            className="mt-3 text-sm font-semibold text-primary hover:underline text-left flex items-center gap-1"
          >
            Open dispatch <Icon icon="lucide:arrow-right" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const StatsGrid: React.FC = () => {
  const stats = [
    { label: 'COMPLETED', value: '418', change: '+32 this quarter', changeType: 'positive' },
    { label: 'ON-TIME RATE', value: '96.2%', change: 'Above 94% target', changeType: 'positive' },
    { label: 'CUSTOMER RATING', value: '4.8', change: 'Illustrative feedback', changeType: 'neutral' },
    { label: 'INCIDENTS', value: '1', change: 'Last 90 days', changeType: 'neutral' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="rounded-xl border border-border bg-card p-4 shadow-sm">
          <p className="text-xs text-muted-foreground font-bold tracking-wider">{stat.label}</p>
          <p className="mt-2 text-2xl font-heading font-bold text-foreground">{stat.value}</p>
          <p
            className={`mt-1 text-xs font-medium ${
              stat.changeType === 'positive' ? 'text-emerald-600' : 'text-muted-foreground'
            }`}
          >
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
};

const ContactVerificationCard: React.FC<ContactVerificationCardProps> = ({ profile }) => {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
        <Icon icon="lucide:user-check" className="text-primary w-5 h-5" />
        Personal, contact &amp; verification
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 mt-5 text-sm">
        <div>
          <p className="text-xs text-muted-foreground">Phone</p>
          <p className="mt-1 font-semibold text-foreground">{profile.phone}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Emergency contact</p>
          <p className="mt-1 font-semibold text-foreground">Nneka Eze · 0802 112 4803</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Driver licence</p>
          <p className="mt-1 font-semibold text-foreground">LIC-LAG-88-013909 · Class G</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Licence expiry</p>
          <p className="mt-1 font-semibold text-emerald-600 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span> 18 Sep 2027 · valid
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Identity verification</p>
          <p className="mt-1 font-semibold text-foreground">Completed 04 Jan 2025</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Safety certification</p>
          <p className="mt-1 font-semibold text-foreground">Battery handling · expires Dec 2026</p>
        </div>
      </div>
    </div>
  );
};

const AvailabilityHistoryCard: React.FC<AvailabilityHistoryCardProps> = ({ onViewAll }) => {
  const schedule = [
    { day: 'Mon', hours: '08–18', active: true },
    { day: 'Tue', hours: '08–18', active: true },
    { day: 'Wed', hours: '08–18', active: true },
    { day: 'Thu', hours: '08–18', active: true },
    { day: 'Fri', hours: '08–18', active: true },
    { day: 'Sat', hours: '08–14', active: false },
    { day: 'Sun', hours: 'Off', active: false },
  ];

  const history = [
    { id: 'CM-LAG-2179', route: 'Yaba → Lekki', status: 'Delivered on time', type: 'success' },
    { id: 'CM-LAG-2161', route: 'Maryland → Ajah', status: 'Delivered on time', type: 'success' },
    { id: 'CM-LAG-2134', route: 'Surulere → Ikoyi', status: 'Delivered +12 min', type: 'warning' },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-heading font-semibold text-foreground">Availability &amp; delivery history</h2>
          <p className="mt-1 text-sm text-muted-foreground">Operational schedule and recent illustrative activity.</p>
        </div>
        <button
          onClick={onViewAll}
          className="h-10 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-muted/50 transition-colors cursor-pointer"
        >
          View all history
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mt-5 text-center text-xs">
        {schedule.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-lg p-3 transition-colors ${
              item.active ? 'bg-muted text-foreground' : 'bg-secondary text-secondary-foreground'
            }`}
          >
            <p className="font-medium">{item.day}</p>
            <p className={`mt-2 font-semibold ${!item.active && item.hours === 'Off' ? 'text-muted-foreground' : ''}`}>
              {item.hours}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-3 text-sm">
        {history.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center border-t border-border pt-3">
            <span className="font-semibold text-foreground">
              {item.id} · {item.route}
            </span>
            <span
              className={`font-semibold ${
                item.type === 'success' ? 'text-emerald-600' : 'text-amber-600'
              }`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const AssignedVehicleCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Assigned vehicle</h2>
      <div className="mt-4 rounded-lg bg-secondary p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-semibold text-secondary-foreground">Van 12 · Toyota Hiace</p>
            <p className="text-xs text-muted-foreground mt-1">VHC-LAG-012 · 1.5T panel van</p>
          </div>
          <Icon icon="lucide:truck" className="text-primary text-2xl" />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
          <div className="bg-card rounded-lg p-2 shadow-sm">
            <span className="text-muted-foreground block">Payload</span>
            <b className="block mt-1 text-foreground">1,000 kg</b>
          </div>
          <div className="bg-card rounded-lg p-2 shadow-sm">
            <span className="text-muted-foreground block">Cargo volume</span>
            <b className="block mt-1 text-foreground">6.0 m³</b>
          </div>
        </div>
        <button
          onClick={() => alert('Opening vehicle record details...')}
          className="mt-4 block text-sm font-semibold text-primary hover:underline text-left cursor-pointer"
        >
          Open vehicle record
        </button>
      </div>
    </div>
  );
};

const DocumentsCard: React.FC = () => {
  const docs = [
    { name: 'Driver licence', status: 'Valid', icon: 'lucide:file-text' },
    { name: 'Address verification', status: 'Verified', icon: 'lucide:home' },
    { name: 'Safety training', status: 'Valid', icon: 'lucide:award' },
  ];

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Documents</h2>
      <div className="mt-4 space-y-3 text-sm">
        {docs.map((doc, idx) => (
          <div key={idx} className="flex items-center justify-between py-1">
            <span className="flex items-center gap-2 text-foreground">
              <Icon icon={doc.icon} className="text-muted-foreground w-4 h-4" />
              {doc.name}
            </span>
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <Icon icon="lucide:check" className="w-4 h-4" /> {doc.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const IncidentsNotesCard: React.FC<IncidentsNotesCardProps> = ({
  notesList,
  operationalNote,
  onNoteChange,
  onSaveNote,
  isSaving,
}) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-heading font-semibold text-foreground">Reported incidents &amp; notes</h2>
      <div className="mt-4 space-y-3 max-h-60 overflow-y-auto pr-1">
        {notesList.map((note, idx) => (
          <div key={idx} className="rounded-lg bg-pink-50 border border-pink-100 p-3">
            <p className="text-sm font-semibold text-pink-900">
              {note.date} · {note.title}
            </p>
            <p className="mt-1 text-xs text-pink-800">{note.content}</p>
          </div>
        ))}
      </div>
      <form onSubmit={onSaveNote} className="mt-4">
        <Textarea
          value={operationalNote}
          onChange={onNoteChange}
          className="h-24 w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          placeholder="Add operational note..."
          required
        ></Textarea>
        <button
          type="submit"
          disabled={isSaving}
          className="mt-3 min-h-11 w-full rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
              Saving...
            </>
          ) : (
            'Save note'
          )}
        </button>
      </form>
    </div>
  );
};

// --- MODALS ---

const EditProfileModal: React.FC<EditModalProps> = ({ isOpen, onClose, profile, onSave }) => {
  const [formData, setFormData] = useState<DriverProfileData>({ ...profile });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSave(formData);
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Edit Driver Profile">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg p-6 shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Edit Driver Profile</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground cursor-pointer">
            <Icon icon="lucide:x" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Full Name</label>
            <Input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Role</label>
              <Input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Phone</label>
              <Input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Route Corridor</label>
            <Input
              type="text"
              value={formData.route}
              onChange={(e) => setFormData({ ...formData, route: e.target.value })}
              className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Status</label>
            <Select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value="On assignment">On assignment</option>
              <option value="Available">Available</option>
              <option value="Off duty">Off duty</option>
            </Select>
          </div>
          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <Input
                type="checkbox"
                checked={formData.verified}
                onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                className="rounded border-input text-primary focus:ring-primary h-4 w-4"
              />
              Identity Verified
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <Input
                type="checkbox"
                checked={formData.heavyCargoCertified}
                onChange={(e) => setFormData({ ...formData, heavyCargoCertified: e.target.checked })}
                className="rounded border-input text-primary focus:ring-primary h-4 w-4"
              />
              Heavy Cargo Certified
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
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

const AssignDispatchModal: React.FC<AssignDispatchModalProps> = ({ isOpen, onClose, dispatch, onSave }) => {
  const [formData, setFormData] = useState<DispatchData>({ ...dispatch });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onSave(formData);
      setIsSubmitting(false);
      onClose();
    }, 1000);
  };

  return (
    <Modal onClose={onClose} label="Assign New Dispatch">
      <div className="bg-card rounded-xl border border-border w-full max-w-lg p-6 shadow-theme animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-heading font-bold text-foreground">Assign New Dispatch</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground cursor-pointer">
            <Icon icon="lucide:x" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Dispatch ID</label>
            <Input
              type="text"
              value={formData.id}
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
              className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Vehicle Assigned</label>
            <Input
              type="text"
              value={formData.vehicle}
              onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
              className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Destination / Location</label>
            <Input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none"
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-border text-sm font-semibold hover:bg-muted/50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 cursor-pointer flex items-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Icon icon="lucide:loader-2" className="animate-spin w-4 h-4" />
                  Assigning...
                </>
              ) : (
                'Assign Dispatch'
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

// --- MAIN COMPONENT ---

const DriverProfile: React.FC = () => {
  // State Variables
  const [activeNavigation, setActiveNavigation] = useState<string>('Drivers');
  const [driverProfile, setDriverProfile] = useState<DriverProfileData>({
    name: 'Michael Eze',
    id: 'DRV-LAG-0187',
    role: 'Van driver',
    route: 'Lagos Island and Lekki corridor',
    phone: '0803 418 7291',
    verified: true,
    heavyCargoCertified: true,
    status: 'On assignment',
  });
  const [currentDispatch, setCurrentDispatch] = useState<DispatchData>({
    id: 'DSP-LAG-0398',
    vehicle: 'Van 12',
    location: 'Lekki Phase 1',
  });
  const [operationalNote, setOperationalNote] = useState<string>('');
  const [notesList, setNotesList] = useState<NoteItem[]>([
    {
      date: '16 Oct 2025',
      title: 'minor route delay',
      content: 'Traffic-related late arrival; closed after dispatcher review.',
    },
  ]);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isAssignDispatchModalOpen, setIsAssignDispatchModalOpen] = useState<boolean>(false);
  const [isSavingNote, setIsSavingNote] = useState<boolean>(false);

  // Event Handlers
  const handleNavigationClick = (nav: string) => {
    setActiveNavigation(nav);
  };

  const handleEditRecord = () => {
    setIsEditModalOpen(true);
  };

  const handleAssignDispatch = () => {
    setIsAssignDispatchModalOpen(true);
  };

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setOperationalNote(e.target.value);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!operationalNote.trim()) return;

    setIsSavingNote(true);
    setTimeout(() => {
      const newNote: NoteItem = {
        date: new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        title: 'operational update',
        content: operationalNote,
      };
      setNotesList([newNote, ...notesList]);
      setOperationalNote('');
      setIsSavingNote(false);
    }, 1000);
  };

  const handleViewAllHistory = () => {
    alert('Navigating to complete delivery history log...');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Custom CSS Variables & Utility Overrides */}
      <style>{`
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
          --font-sans: Inter, sans-serif;
          --font-heading: Inter, sans-serif;
          --font-mono: JetBrains Mono, monospace;
          --shadow-offset-x: 0;
          --shadow-offset-y: 10;
          --shadow-blur: 30;
          --shadow-spread: -8;
          --shadow-color: rgba(15, 23, 42, 0.12);
        }
        .shadow-theme {
          box-shadow:
            calc(var(--shadow-offset-x, 0) * 1px) calc(var(--shadow-offset-y, 10) * 1px)
            calc(var(--shadow-blur, 30) * 1px) calc(var(--shadow-spread, -8) * 1px)
            var(--shadow-color, rgba(15, 23, 42, 0.12));
        }
      `}</style>

      <div className="flex flex-1">
        {/* Sidebar Component */}
        <Sidebar activeNavigation={activeNavigation} onNavigate={handleNavigationClick} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-hidden">
          {/* Header Component */}
          <Header onEdit={handleEditRecord} onAssign={handleAssignDispatch} />

          {/* Page Content */}
          <div className="p-7 max-w-[1540px] space-y-6">
            {/* Driver Hero Card */}
            <DriverHeroCard profile={driverProfile} dispatch={currentDispatch} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column */}
              <section className="lg:col-span-8 space-y-6">
                {/* Stats Grid */}
                <StatsGrid />

                {/* Contact & Verification Card */}
                <ContactVerificationCard profile={driverProfile} />

                {/* Availability & History Card */}
                <AvailabilityHistoryCard onViewAll={handleViewAllHistory} />
              </section>

              {/* Right Column */}
              <aside className="lg:col-span-4 space-y-6">
                {/* Assigned Vehicle Card */}
                <AssignedVehicleCard />

                {/* Documents Card */}
                <DocumentsCard />

                {/* Incidents & Notes Card */}
                <IncidentsNotesCard
                  notesList={notesList}
                  operationalNote={operationalNote}
                  onNoteChange={handleNoteChange}
                  onSaveNote={handleSaveNote}
                  isSaving={isSavingNote}
                />
              </aside>
            </div>
          </div>
        </main>
      </div>

      {/* Modals */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        profile={driverProfile}
        onSave={(updated) => setDriverProfile(updated)}
      />

      <AssignDispatchModal
        isOpen={isAssignDispatchModalOpen}
        onClose={() => setIsAssignDispatchModalOpen(false)}
        dispatch={currentDispatch}
        onSave={(updated) => setCurrentDispatch(updated)}
      />
    </div>
  );
};

export default DriverProfile;