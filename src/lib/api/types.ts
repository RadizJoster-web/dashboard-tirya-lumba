// Response shapes from API_DOCUMENTATION.md, trimmed to the fields this dashboard reads.

export interface ServerArea {
  id: string;
  name: string;
  _count?: {
    locations: number;
  };
}

export interface ServerLocation {
  id: string;
  name: string;
  category?: string;
  mapUrl?: string;
  imageUrl?: string | null;
  ticketInfo?: string | null;
  isCoachRegistrationOpen?: boolean;
  areaId?: string;
  areaName?: string;
  regularPrice?: number;
}

export interface ServerPackage {
  id: string;
  locationId: string;
  type: string;
  ageCategory?: 'ALL' | 'ANAK' | 'DEWASA';
  price: number;
  registrationFee?: number;
  sessionCount?: number;
  description?: string | null;
}

export interface DashboardSummaryData {
  totalSiswa: number;
  totalGuru: number;
  totalPendaftar: number;
  chartData: {
    data: number[];
    labels: string[];
    total: number;
    title: string;
    subtitle: string;
    statLabel: string;
  };
}

export interface ServerSession {
  id: string;
  dayOfWeek: string;
  sessionName: string;
  startTime: string;
  endTime: string;
  locationId: string | null;
}

export interface ServerPoolManager {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  profilePictureUrl?: string | null;
  role: string;
  isVerified: boolean;
  isActive: boolean;
  locationId?: string;
  location?: { name: string; area?: { name?: string } };
}

export interface ServerInstructor {
  id: string;
  fullName: string;
  phone?: string;
  profilePictureUrl?: string;
  isActive: boolean;
}

export interface ServerInstructorScheduleItem {
  id: string;
  dayOfWeek: string;
  sessionName: string;
  locationId: string;
  startTime?: string | null;
  endTime?: string | null;
  totalStudents?: number;
  location?: { id: string; name: string } | null;
}

export interface ServerInstructorDetail extends ServerInstructor {
  email?: string;
  isVerified?: boolean;
  schedules?: ServerInstructorScheduleItem[];
  instructorProfile?: {
    shortBio?: string;
    license?: string;
    experience?: string;
    locations?: Array<{ id: string; name: string; area?: { name?: string } }>;
  };
}

export interface ServerUser {
  userId: string;
  email: string;
  phone?: string | null;
  fullName?: string;
  profilePictureUrl?: string | null;
  locationId?: string | null;
  locationName?: string | null;
  role: string;
}

export interface ServerLogin {
  token: string;
  user: ServerUser;
}

export * from './operationalTypes';
export type { ServerRegistration, ServerRegistrationDetail } from './registrationTypes';
export * from './monitoringTypes';
