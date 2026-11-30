/**
 * Master Admin Panel Data Types & Interface Definitions
 * Implements complete specifications from Sections 1 through 35.
 */

export type AdminRole =
  | 'SUPER_ADMIN'
  | 'OPERATIONS_ADMIN'
  | 'VENDOR_MANAGEMENT_ADMIN'
  | 'PRODUCT_APPROVAL_ADMIN'
  | 'SERVICE_MANAGEMENT_ADMIN'
  | 'CUSTOMER_SUPPORT_ADMIN'
  | 'FINANCE_ADMIN'
  | 'CONTENT_MANAGEMENT_ADMIN';

export type AdminPermission =
  | 'VIEW_CUSTOMERS'
  | 'EDIT_CUSTOMERS'
  | 'MANAGE_VENDORS'
  | 'APPROVE_VENDORS'
  | 'APPROVE_PRODUCTS'
  | 'ASSIGN_REQUESTS'
  | 'MANAGE_ORDERS'
  | 'MANAGE_SERVICES'
  | 'MANAGE_PAYMENTS'
  | 'MANAGE_SETTLEMENTS'
  | 'MANAGE_COMPLAINTS'
  | 'VIEW_REPORTS'
  | 'MANAGE_WEBSITE_CONTENT'
  | 'MANAGE_ADMIN_USERS';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AdminRole;
  roleTitle: string;
  permissions: AdminPermission[];
  lastLogin: string;
  isActive: boolean;
  twoFactorEnabled: boolean;
}

// 10 Customer Request Types (Section 4)
export type RequestType =
  | 'VEHICLE_ENQUIRY'
  | 'VEHICLE_QUOTATION'
  | 'TEST_DRIVE'
  | 'VEHICLE_PURCHASE'
  | 'SPARE_PARTS_ENQUIRY'
  | 'SPARE_PARTS_PURCHASE'
  | 'SERVICE_BOOKING'
  | 'REPAIR_REQUEST'
  | 'GENERAL_ENQUIRY'
  | 'COMPLAINT_SUPPORT';

export type RequestStatus =
  | 'NEW'
  | 'UNDER_REVIEW'
  | 'PENDING_INFO'
  | 'READY_FOR_ASSIGNMENT'
  | 'ASSIGNED'
  | 'ACCEPTED_BY_VENDOR'
  | 'REJECTED_BY_VENDOR'
  | 'REASSIGNMENT_REQUIRED'
  | 'IN_PROGRESS'
  | 'CUSTOMER_APPROVAL_PENDING'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'CLOSED'
  | 'DISPUTED';

export type PriorityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface CustomerRequestItem {
  id: string;
  requestId: string;
  type: RequestType;
  title: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: string;
  pincode: string;
  vehicleCategory?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  productOrServiceDetails: string;
  description: string;
  attachments?: string[];
  createdAt: string;
  preferredDateTime?: string;
  status: RequestStatus;
  priority: PriorityLevel;
  assignedVendorId?: string;
  assignedVendorName?: string;
  assignedAdminName?: string;
  internalRemarks?: string;
  reassignmentReason?: string;
}

// Product Approval Statuses (Sections 9 & 10)
export type ApprovalStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'PENDING_APPROVAL'
  | 'UNDER_REVIEW'
  | 'CHANGES_REQUIRED'
  | 'RESUBMITTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUSPENDED'
  | 'DEACTIVATED';

export interface VehicleProductSubmission {
  id: string;
  productId: string;
  name: string;
  vendorId: string;
  vendorName: string;
  category: 'ELECTRIC_SCOOTER' | 'ELECTRIC_AUTO' | 'ELECTRIC_LOADER' | 'ELECTRIC_CAR';
  brand: string;
  model: string;
  exShowroomPrice: number;
  sellingPrice: number;
  certifiedRangeKm: number;
  batteryCapacityKwh: number;
  topSpeedKmh: number;
  chargingTimeHours: number;
  loadCapacityKg?: number;
  warrantyYears: number;
  warrantyKm: number;
  araiCertified: boolean;
  approvalStatus: ApprovalStatus;
  submissionDate: string;
  lastUpdated: string;
  imageUrl: string;
  adminReviewRemarks?: string;
  changesRequestedNotes?: string;
}

export interface SparePartProductSubmission {
  id: string;
  productId: string;
  name: string;
  vendorId: string;
  vendorName: string;
  category: string;
  sku: string;
  sellingPrice: number;
  mrp: number;
  stock: number;
  compatibleVehicles: string[];
  warrantyMonths: number;
  approvalStatus: ApprovalStatus;
  submissionDate: string;
  imageUrl: string;
  adminReviewRemarks?: string;
}

// Vendor Types (Sections 6, 7, 8)
export type VendorType = 'VEHICLE_VENDOR' | 'SPARE_PARTS_VENDOR' | 'SERVICE_PARTNER';

export interface VendorItem {
  id: string;
  vendorCode: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  city: string;
  type: VendorType;
  registrationDate: string;
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'SUSPENDED' | 'REJECTED';
  isActive: boolean;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  averageRating: number;
  pincodeCoverage: string[];
  kycVerified: boolean;
  bankDetails?: {
    accountNumber: string;
    ifsc: string;
    bankName: string;
  };
}

// Orders, Test Drives, Quotations & Bookings (Sections 12, 13, 14, 15, 16)
export interface VehicleOrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  vendorName: string;
  vehicleModel: string;
  bookingAmount: number;
  totalAmount: number;
  status: 'NEW' | 'PAYMENT_CONFIRMED' | 'ASSIGNED' | 'PROCESSING' | 'READY_DELIVERY' | 'DELIVERED' | 'CANCELLED';
  orderDate: string;
  city: string;
}

export interface SparePartOrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  supplierName: string;
  partName: string;
  quantity: number;
  totalAmount: number;
  status: 'CONFIRMED' | 'ASSIGNED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'RETURN_REQUESTED';
  orderDate: string;
  city: string;
}

export interface TestDriveRecord {
  id: string;
  requestId: string;
  customerName: string;
  customerPhone: string;
  vehicleModel: string;
  dealerName: string;
  scheduledDate: string;
  status: 'NEW' | 'ASSIGNED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  location: string;
}

export interface QuotationRecord {
  id: string;
  quoteId: string;
  customerName: string;
  customerPhone: string;
  vehicleModel: string;
  assignedDealers: string[];
  quotedPrice: number;
  status: 'PENDING_REVIEW' | 'ASSIGNED' | 'RECEIVED' | 'SENT_TO_CUSTOMER' | 'ACCEPTED';
  validUntil: string;
}

export interface ServiceBookingRecord {
  id: string;
  bookingId: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  partnerName: string;
  timeSlot: string;
  status: 'NEW' | 'ASSIGNED' | 'CONFIRMED' | 'DISPATCHED' | 'IN_PROGRESS' | 'COMPLETED';
  estimateAmount: number;
}

// Financials (Sections 18, 19, 20)
export interface PaymentTransaction {
  id: string;
  transactionId: string;
  referenceId: string;
  type: 'VEHICLE_BOOKING' | 'SPARE_PARTS' | 'SERVICE';
  customerName: string;
  grossAmount: number;
  platformCommission: number;
  netPayable: number;
  status: 'SUCCESSFUL' | 'PENDING' | 'FAILED' | 'REFUNDED';
  date: string;
}

export interface SettlementRecord {
  id: string;
  settlementId: string;
  vendorName: string;
  vendorType: VendorType;
  payableAmount: number;
  commissionDeducted: number;
  status: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'PAID' | 'REJECTED';
  bankAccount: string;
  transactionRef?: string;
  requestDate: string;
}

export interface ComplaintTicket {
  id: string;
  complaintId: string;
  customerName: string;
  customerPhone: string;
  category: string;
  description: string;
  relatedEntity: string;
  priority: PriorityLevel;
  status: 'NEW' | 'UNDER_REVIEW' | 'ASSIGNED' | 'RESOLVED' | 'ESCALATED';
  createdAt: string;
}

export interface AuditLogItem {
  id: string;
  adminName: string;
  adminRole: AdminRole;
  action: string;
  module: string;
  targetId: string;
  details: string;
  timestamp: string;
}

export interface DashboardStats {
  totalCustomers: number;
  activeCustomers: number;
  totalVehicleVendors: number;
  pendingVehicleVendorApprovals: number;
  totalSparePartsVendors: number;
  pendingSparePartsVendorApprovals: number;
  totalServicePartners: number;
  pendingServicePartnerApprovals: number;
  totalVehicleProducts: number;
  pendingVehicleProductApprovals: number;
  approvedVehicleProducts: number;
  totalSparePartsProducts: number;
  pendingSparePartsApprovals: number;
  approvedSparePartsProducts: number;
  totalCustomerRequests: number;
  unassignedRequests: number;
  assignedRequests: number;
  pendingRequests: number;
  completedRequests: number;
  totalVehicleOrders: number;
  totalSparePartsOrders: number;
  totalServiceBookings: number;
  totalRevenue: number;
  platformCommission: number;
  pendingSettlements: number;
}
