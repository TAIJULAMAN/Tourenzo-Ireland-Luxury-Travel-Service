import { ReactNode } from "react";

export type BookingStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED" | "IN_PROGRESS";

export interface DashboardMetricItem {
  id: number | string;
  label: string;
  value: string | number;
  icon: ReactNode;
  bg: string;
  accent: string;
  trend?: {
    isPositive: boolean;
    value: string;
  };
}

export interface DashboardBookingItem {
  id: string;
  bookingReference?: string;
  serviceType: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  destination?: string;
  date: string;
  time: string;
  passengers?: number;
  totalPrice?: number;
  status: BookingStatus;
  vehicleName?: string;
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
  [key: string]: any;
}

export interface DashboardMetricsProps {
  isLoading: boolean;
  isAgent: boolean;
  dashboardData: any;
}

export interface BookingsTableProps {
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  isLoading: boolean;
  isError: boolean;
  filteredBookings: DashboardBookingItem[];
  handleViewBooking: (booking: DashboardBookingItem) => void;
}

export interface BookingsStatsProps {
  stats: {
    totalBookings?: number;
    confirmedBookings?: number;
    pendingBookings?: number;
    cancelledBookings?: number;
  };
  isLoading?: boolean;
}

export interface ViewBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: DashboardBookingItem | null;
}

export interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId: string;
  onSubmitSuccess?: () => void;
}

export interface SidebarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export interface EditProfileFormData {
  name: string;
  email: string;
  contactNumber: string;
  address?: string;
  avatar?: string;
}
