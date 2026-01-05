// Machine Types
export type MachineType = 'offset' | 'digital' | 'flexo' | 'gravure' | 'screen' | 'finishing' | 'cutting' | 'binding';
export type MachineCategory = 'sheetfed' | 'webfed' | 'packaging' | 'label' | 'post-press';
export type MachineStatus = 'available' | 'reserved' | 'sold' | 'under-inspection';
export type ConditionScore = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface MachineSpecs {
  maxSheetSize: string;
  minSheetSize: string;
  maxSpeed: number; // sheets/hour
  colors: number;
  coatingUnits: number;
  perfecting: boolean;
  automation: string[];
  dimensions: { length: number; width: number; height: number };
  weight: number; // kg
  power: string;
}

export interface Machine {
  id: string;
  name: string;
  brand: string;
  model: string;
  serialNumber: string;
  year: number;
  type: MachineType;
  category: MachineCategory;
  condition: ConditionScore;
  status: MachineStatus;
  price: number;
  currency: 'EUR';
  location: string;
  operatingHours: number;
  impressionCount: number;
  specs: MachineSpecs;
  images: string[];
  videos: string[];
  sellerId: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Service Records
export type ServiceType = 'maintenance' | 'repair' | 'upgrade' | 'part-replacement' | 'inspection';

export interface ServiceRecord {
  id: string;
  machineId: string;
  date: string;
  type: ServiceType;
  title: string;
  description: string;
  cost?: number;
  technician?: string;
  documents?: string[];
}

// Sensor Data
export interface SensorReading {
  timestamp: string;
  operatingHours: number;
  impressions: number;
  vibration: number; // mm/s
  temperature: number; // °C
  alerts: string[];
}

// Inspection Reports
export interface ComponentScore {
  name: string;
  score: number;
  notes: string;
}

export interface InspectionReport {
  id: string;
  machineId: string;
  date: string;
  inspector: string;
  company: string;
  overallScore: number;
  components: ComponentScore[];
  findings: string[];
  recommendations: string[];
  documentUrl: string;
}

// Documents
export type DocumentType = 'certificate' | 'manual' | 'compliance' | 'inspection' | 'other';

export interface Document {
  id: string;
  machineId: string;
  type: DocumentType;
  name: string;
  url: string;
  uploadedAt: string;
}

// Inquiries
export type InquiryStatus = 'new' | 'in-conversation' | 'inspection-scheduled' | 'closed';

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
}

export interface Inquiry {
  id: string;
  machineId: string;
  machineName: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  sellerId: string;
  status: InquiryStatus;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

// Users
export type UserRole = 'seller' | 'buyer';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  company?: string;
  location: string;
  phone?: string;
  verified: boolean;
  avatar?: string;
}
