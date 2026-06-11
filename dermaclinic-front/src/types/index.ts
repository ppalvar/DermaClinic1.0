// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

/** A multilingual text field stored as a keyed object. */
export interface MultiLang {
  es: string;
  en: string;
  pt: string;
}

/** Supported language codes. */
export type Lang = 'es' | 'en' | 'pt';

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export type UserRole = 'Admin' | 'Doctor';

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

// ---------------------------------------------------------------------------
// Homepage
// ---------------------------------------------------------------------------

export type SectionType = 'Hero' | 'Welcome' | 'Cards' | 'Content';
export type ItemType    = 'Card' | 'Stat' | 'Feature';

export interface HomepageItem {
  id: number;
  itemType: ItemType;
  displayOrder: number;
  isPublished: boolean;
  label:    MultiLang;
  title:    MultiLang;
  body:     MultiLang;
  imageUrl: string | null;
  imageAlt: MultiLang;
  ctaLabel: MultiLang;
  ctaUrl:   string | null;
  cssVariant: string | null;
}

export interface HomepageSection {
  id: number;
  sectionType: SectionType;
  adminLabel: string;
  displayOrder: number;
  isPublished: boolean;
  eyebrow:       MultiLang;
  title:         MultiLang;
  body:          MultiLang;
  secondaryBody: MultiLang;
  imageUrl:      string | null;
  imageAlt:      MultiLang;
  primaryLabel:  MultiLang;
  primaryUrl:    string | null;
  secondaryLabel: MultiLang;
  secondaryUrl:   string | null;
  cssVariant: string | null;
  items: HomepageItem[];
}

/** Payload for POST /homepage and PUT /homepage/:id */
export type SectionPayload = Omit<HomepageSection, 'id' | 'items'>;

/** Payload for POST /homepage/:sectionId/items */
export type ItemPayload = Omit<HomepageItem, 'id'>;

/** Payload for PATCH /homepage/:sectionId/items/:itemId */
export type ItemPatchPayload = Partial<Omit<HomepageItem, 'id'>>;

// ---------------------------------------------------------------------------
// Appointments
// ---------------------------------------------------------------------------

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
export type TimeSlot = 'Morning' | 'Afternoon' | 'Evening';

export interface Appointment {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;       // ISO date string "YYYY-MM-DD"
  preferredTimeSlot: TimeSlot;
  reasonForVisit: string;
  referralSource: string;
  languagePreference: Lang;
  status: AppointmentStatus;
  createdAt: string;           // ISO datetime string
  notes: string | null;
}

/** Public form payload for POST /appointments */
export interface CreateAppointmentPayload {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTimeSlot: TimeSlot;
  reasonForVisit: string;
  referralSource: string;
  languagePreference: Lang;
}

/** Payload for PATCH /appointments/:id */
export interface UpdateAppointmentPayload {
  status?: AppointmentStatus;
  notes?: string;
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export interface User {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string; // ISO datetime string
}

/** Payload for POST /users */
export interface CreateUserPayload {
  fullName: string;
  email: string;
  role: UserRole;
}

/** Payload for PUT /users/:id */
export interface UpdateUserPayload {
  fullName: string;
  email: string;
  role: UserRole;
}

// ---------------------------------------------------------------------------
// Context & Layout helpers
// ---------------------------------------------------------------------------

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  logout: () => void;
}

export interface BackofficeOutletContext {
  setPageTitle: (title: string) => void;
  setPageSubtitle: (subtitle: string) => void;
}

// ---------------------------------------------------------------------------
// Component props
// ---------------------------------------------------------------------------

export interface NavBarProps {
  onBookAppointment?: () => void;
}

export interface AppointmentModalProps {
  onClose: () => void;
}

export interface LoadingSpinnerProps {
  message?: string;
}

export interface StatusBadgeProps {
  status: string;
}

export interface MultiLangInputProps {
  label?: string;
  value: Partial<MultiLang>;
  onChange: (val: MultiLang) => void;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  required?: boolean;
}

export interface BackofficeSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}