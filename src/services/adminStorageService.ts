import {
  AdminRole,
  AdminPermission,
  AdminUser,
  CustomerRequestItem,
  VehicleProductSubmission,
  SparePartProductSubmission,
  VendorItem,
  VehicleOrderRecord,
  SparePartOrderRecord,
  TestDriveRecord,
  QuotationRecord,
  ServiceBookingRecord,
  PaymentTransaction,
  SettlementRecord,
  ComplaintTicket,
  AuditLogItem,
  DashboardStats
} from '../types/admin';

export const ROLE_PERMISSIONS: Record<AdminRole, { title: string; permissions: AdminPermission[] }> = {
  SUPER_ADMIN: {
    title: 'Super Administrator',
    permissions: [
      'VIEW_CUSTOMERS', 'EDIT_CUSTOMERS', 'MANAGE_VENDORS', 'APPROVE_VENDORS',
      'APPROVE_PRODUCTS', 'ASSIGN_REQUESTS', 'MANAGE_ORDERS', 'MANAGE_SERVICES',
      'MANAGE_PAYMENTS', 'MANAGE_SETTLEMENTS', 'MANAGE_COMPLAINTS', 'VIEW_REPORTS',
      'MANAGE_WEBSITE_CONTENT', 'MANAGE_ADMIN_USERS'
    ]
  },
  OPERATIONS_ADMIN: {
    title: 'Operations Director',
    permissions: [
      'VIEW_CUSTOMERS', 'MANAGE_VENDORS', 'ASSIGN_REQUESTS', 'MANAGE_ORDERS',
      'MANAGE_SERVICES', 'VIEW_REPORTS'
    ]
  },
  VENDOR_MANAGEMENT_ADMIN: {
    title: 'Vendor Onboarding Head',
    permissions: ['MANAGE_VENDORS', 'APPROVE_VENDORS', 'VIEW_REPORTS']
  },
  PRODUCT_APPROVAL_ADMIN: {
    title: 'Chief Technical Inspector',
    permissions: ['APPROVE_PRODUCTS', 'VIEW_REPORTS']
  },
  SERVICE_MANAGEMENT_ADMIN: {
    title: 'Fleet & Service Controller',
    permissions: ['MANAGE_SERVICES', 'ASSIGN_REQUESTS', 'VIEW_CUSTOMERS']
  },
  CUSTOMER_SUPPORT_ADMIN: {
    title: 'Customer Care Lead',
    permissions: ['VIEW_CUSTOMERS', 'MANAGE_COMPLAINTS', 'ASSIGN_REQUESTS']
  },
  FINANCE_ADMIN: {
    title: 'Finance & Settlement Officer',
    permissions: ['MANAGE_PAYMENTS', 'MANAGE_SETTLEMENTS', 'VIEW_REPORTS']
  },
  CONTENT_MANAGEMENT_ADMIN: {
    title: 'Marketing & CMS Manager',
    permissions: ['MANAGE_WEBSITE_CONTENT', 'VIEW_REPORTS']
  }
};

const DEFAULT_ADMIN: AdminUser = {
  id: 'adm-001',
  name: 'Rajesh Varma',
  email: 'admin@vidyutva.in',
  phone: '+91 98110 24560',
  role: 'SUPER_ADMIN',
  roleTitle: 'Super Administrator',
  permissions: ROLE_PERMISSIONS.SUPER_ADMIN.permissions,
  lastLogin: new Date().toISOString(),
  isActive: true,
  twoFactorEnabled: true
};

const INITIAL_REQUESTS: CustomerRequestItem[] = [
  {
    id: 'req-101',
    requestId: 'REQ-2026-0891',
    type: 'TEST_DRIVE',
    title: 'Doorstep Test Drive Request - Electra Glide Pro',
    customerName: 'Aarav Sharma',
    customerPhone: '+91 98234 11220',
    customerEmail: 'aarav.sharma@gmail.com',
    city: 'New Delhi',
    pincode: '110001',
    vehicleCategory: 'ELECTRIC_SCOOTER',
    vehicleBrand: 'ElectraMobility',
    vehicleModel: 'Electra Glide Pro',
    productOrServiceDetails: 'High-speed smart electric scooter with 170km range',
    description: 'Looking to book a weekend doorstep test drive at Connaught Place office.',
    createdAt: '2026-11-30T07:15:00Z',
    preferredDateTime: '2026-12-02 11:00 AM',
    status: 'NEW',
    priority: 'HIGH'
  },
  {
    id: 'req-102',
    requestId: 'REQ-2026-0892',
    type: 'VEHICLE_QUOTATION',
    title: 'Commercial Fleet Quotation (10 Cargo Autos)',
    customerName: 'Vikram Logistic Hub',
    customerPhone: '+91 98711 55670',
    customerEmail: 'fleet@vikramlogistics.in',
    city: 'Bengaluru',
    pincode: '560001',
    vehicleCategory: 'ELECTRIC_AUTO',
    vehicleBrand: 'Shakti EV Commercials',
    vehicleModel: 'Shakti LoadMax 900',
    productOrServiceDetails: 'L5 Heavy Duty Electric Cargo Auto with 900kg payload',
    description: 'Require formal quotation including FAME-II subsidy and bulk battery warranty for 10 units.',
    createdAt: '2026-11-30T06:30:00Z',
    status: 'UNDER_REVIEW',
    priority: 'URGENT'
  },
  {
    id: 'req-103',
    requestId: 'REQ-2026-0893',
    type: 'SERVICE_BOOKING',
    title: 'Doorstep Battery Health Check & Preventive Maintenance',
    customerName: 'Pooja Iyer',
    customerPhone: '+91 99801 44321',
    customerEmail: 'pooja.iyer@outlook.com',
    city: 'Bengaluru',
    pincode: '560038',
    vehicleCategory: 'ELECTRIC_SCOOTER',
    vehicleBrand: 'Vidyut Motors',
    vehicleModel: 'ThunderVolt X',
    productOrServiceDetails: 'General 5000km service + regenerative braking inspection',
    description: 'Brake pads feeling soft and state-of-charge jumping slightly during acceleration.',
    createdAt: '2026-11-29T18:20:00Z',
    preferredDateTime: '2026-12-01 02:30 PM',
    status: 'ASSIGNED',
    priority: 'MEDIUM',
    assignedVendorId: 'sp-001',
    assignedVendorName: 'Greaves Electric Van #3'
  },
  {
    id: 'req-104',
    requestId: 'REQ-2026-0894',
    type: 'SPARE_PARTS_PURCHASE',
    title: 'Smart Fast Charger 3.3kW for E-Rickshaw Fleet',
    customerName: 'Sunil Verma',
    customerPhone: '+91 94120 78901',
    customerEmail: 'sunil.v@transportco.com',
    city: 'Lucknow',
    pincode: '226001',
    productOrServiceDetails: '48V 40A IP67 Smart CAN Bus Lithium Battery Charger',
    description: 'Need 4 genuine OEM chargers with 3-year warranty for Lucknow depot.',
    createdAt: '2026-11-29T14:10:00Z',
    status: 'READY_FOR_ASSIGNMENT',
    priority: 'HIGH'
  }
];

const INITIAL_VEHICLES: VehicleProductSubmission[] = [
  {
    id: 'sub-v-001',
    productId: 'VEH-SUB-881',
    name: 'Electra Glide Pro Max (2026 Facelift)',
    vendorId: 'vnd-001',
    vendorName: 'ElectraMobility India Pvt Ltd',
    category: 'ELECTRIC_SCOOTER',
    brand: 'ElectraMobility',
    model: 'Glide Pro Max',
    exShowroomPrice: 139999,
    sellingPrice: 129999,
    certifiedRangeKm: 185,
    batteryCapacityKwh: 4.2,
    topSpeedKmh: 98,
    chargingTimeHours: 3.8,
    warrantyYears: 3,
    warrantyKm: 60000,
    araiCertified: true,
    approvalStatus: 'PENDING_APPROVAL',
    submissionDate: '2026-11-29T10:00:00Z',
    lastUpdated: '2026-11-29T10:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'sub-v-002',
    productId: 'VEH-SUB-882',
    name: 'Shakti LoadMax 900 Commercial Cargo Auto',
    vendorId: 'vnd-002',
    vendorName: 'Shakti EV Commercials',
    category: 'ELECTRIC_AUTO',
    brand: 'Shakti EV',
    model: 'LoadMax 900',
    exShowroomPrice: 320000,
    sellingPrice: 295000,
    certifiedRangeKm: 140,
    batteryCapacityKwh: 8.5,
    topSpeedKmh: 55,
    chargingTimeHours: 5.5,
    loadCapacityKg: 900,
    warrantyYears: 3,
    warrantyKm: 75000,
    araiCertified: true,
    approvalStatus: 'APPROVED',
    submissionDate: '2026-11-20T10:00:00Z',
    lastUpdated: '2026-11-22T14:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&auto=format&fit=crop&q=80'
  }
];

const INITIAL_SPARES: SparePartProductSubmission[] = [
  {
    id: 'sub-s-001',
    productId: 'PRT-SUB-301',
    name: 'Smart Regenerative Controller 60V-72V 45A',
    vendorId: 'vnd-003',
    vendorName: 'ElectroSpark Auto Components',
    category: 'Controller',
    sku: 'ESP-CTL-6072',
    sellingPrice: 8499,
    mrp: 11999,
    stock: 45,
    compatibleVehicles: ['Electra Glide Pro', 'ThunderVolt X', 'Ather 450X'],
    warrantyMonths: 18,
    approvalStatus: 'PENDING_APPROVAL',
    submissionDate: '2026-11-28T12:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80'
  }
];

const INITIAL_VENDORS: VendorItem[] = [
  {
    id: 'vnd-001',
    vendorCode: 'VND-EV-01',
    name: 'Alok Singhania',
    businessName: 'ElectraMobility India Pvt Ltd',
    phone: '+91 98100 23456',
    email: 'contact@electramobility.in',
    city: 'New Delhi',
    type: 'VEHICLE_VENDOR',
    registrationDate: '2026-08-15',
    status: 'APPROVED',
    isActive: true,
    totalProducts: 4,
    totalOrders: 32,
    totalRevenue: 4120000,
    averageRating: 4.8,
    pincodeCoverage: ['110001', '110020', '122001'],
    kycVerified: true
  },
  {
    id: 'vnd-002',
    vendorCode: 'VND-EV-02',
    name: 'Harpreet Singh',
    businessName: 'Shakti EV Commercials',
    phone: '+91 98111 88990',
    email: 'sales@shaktiev.com',
    city: 'Ludhiana',
    type: 'VEHICLE_VENDOR',
    registrationDate: '2026-09-01',
    status: 'APPROVED',
    isActive: true,
    totalProducts: 2,
    totalOrders: 18,
    totalRevenue: 5310000,
    averageRating: 4.7,
    pincodeCoverage: ['141001', '110001', '560001'],
    kycVerified: true
  },
  {
    id: 'vnd-003',
    vendorCode: 'VND-PRT-01',
    name: 'Ramesh Patel',
    businessName: 'ElectroSpark Auto Components',
    phone: '+91 97234 56789',
    email: 'info@electrospark.in',
    city: 'Ahmedabad',
    type: 'SPARE_PARTS_VENDOR',
    registrationDate: '2026-10-12',
    status: 'PENDING_APPROVAL',
    isActive: false,
    totalProducts: 12,
    totalOrders: 0,
    totalRevenue: 0,
    averageRating: 0,
    pincodeCoverage: ['380001', '380015'],
    kycVerified: true
  },
  {
    id: 'sp-001',
    vendorCode: 'SRV-VAN-01',
    name: 'Vikas Sharma',
    businessName: 'Greaves Mobile EV Diagnostics',
    phone: '+91 98450 11990',
    email: 'fleet.bangalore@greavesev.in',
    city: 'Bengaluru',
    type: 'SERVICE_PARTNER',
    registrationDate: '2026-10-01',
    status: 'APPROVED',
    isActive: true,
    totalProducts: 8,
    totalOrders: 64,
    totalRevenue: 128000,
    averageRating: 4.9,
    pincodeCoverage: ['560001', '560038', '560100'],
    kycVerified: true
  }
];

const INITIAL_V_ORDERS: VehicleOrderRecord[] = [
  {
    id: 'ord-v-01',
    orderNumber: 'EV-ORD-2026-901',
    customerName: 'Priya Nambiar',
    customerPhone: '+91 98451 22334',
    vendorName: 'ElectraMobility India Pvt Ltd',
    vehicleModel: 'Electra Glide Pro (Deep Forest Green)',
    bookingAmount: 2999,
    totalAmount: 129999,
    status: 'PAYMENT_CONFIRMED',
    orderDate: '2026-11-28',
    city: 'Bengaluru'
  }
];

const INITIAL_P_ORDERS: SparePartOrderRecord[] = [
  {
    id: 'ord-p-01',
    orderNumber: 'PRT-ORD-2026-442',
    customerName: 'Manoj Kumar',
    customerPhone: '+91 98112 33445',
    supplierName: 'ElectroSpark Auto Components',
    partName: 'Smart Controller 72V 45A',
    quantity: 1,
    totalAmount: 8499,
    status: 'CONFIRMED',
    orderDate: '2026-11-29',
    city: 'New Delhi'
  }
];

const INITIAL_TEST_DRIVES: TestDriveRecord[] = [
  {
    id: 'td-01',
    requestId: 'REQ-2026-0891',
    customerName: 'Aarav Sharma',
    customerPhone: '+91 98234 11220',
    vehicleModel: 'Electra Glide Pro',
    dealerName: 'ElectraMobility Connaught Showroom',
    scheduledDate: '2026-12-02 11:00 AM',
    status: 'CONFIRMED',
    location: 'Connaught Place, New Delhi'
  }
];

const INITIAL_QUOTES: QuotationRecord[] = [
  {
    id: 'qt-01',
    quoteId: 'QUO-2026-118',
    customerName: 'Vikram Logistic Hub',
    customerPhone: '+91 98711 55670',
    vehicleModel: 'Shakti LoadMax 900 (10 Units)',
    assignedDealers: ['Shakti EV Commercials'],
    quotedPrice: 2850000,
    status: 'SENT_TO_CUSTOMER',
    validUntil: '2026-12-10'
  }
];

const INITIAL_SERVICES: ServiceBookingRecord[] = [
  {
    id: 'srv-01',
    bookingId: 'SRV-2026-550',
    customerName: 'Pooja Iyer',
    customerPhone: '+91 99801 44321',
    serviceType: 'Doorstep Battery & Regenerative Diagnostic',
    partnerName: 'Greaves Mobile EV Diagnostics',
    timeSlot: '2026-12-01 02:30 PM',
    status: 'ASSIGNED',
    estimateAmount: 1499
  }
];

const INITIAL_PAYMENTS: PaymentTransaction[] = [
  {
    id: 'tx-001',
    transactionId: 'TXN-RAZ-9821034',
    referenceId: 'EV-ORD-2026-901',
    type: 'VEHICLE_BOOKING',
    customerName: 'Priya Nambiar',
    grossAmount: 2999,
    platformCommission: 150,
    netPayable: 2849,
    status: 'SUCCESSFUL',
    date: '2026-11-28 14:22'
  }
];

const INITIAL_SETTLEMENTS: SettlementRecord[] = [
  {
    id: 'set-001',
    settlementId: 'SET-2026-044',
    vendorName: 'ElectraMobility India Pvt Ltd',
    vendorType: 'VEHICLE_VENDOR',
    payableAmount: 185000,
    commissionDeducted: 9250,
    status: 'PENDING',
    bankAccount: 'HDFC BANK - A/C: ******4491 (IFSC: HDFC000102)',
    requestDate: '2026-11-28'
  }
];

const INITIAL_COMPLAINTS: ComplaintTicket[] = [
  {
    id: 'cmp-001',
    complaintId: 'CMP-2026-031',
    customerName: 'Rohit Deshmukh',
    customerPhone: '+91 97112 00334',
    category: 'Product Range Issue',
    description: 'Vehicle ARAI range claimed 120km, but actual eco mode delivers only 75km on flat terrain.',
    relatedEntity: 'ThunderVolt X Commuter',
    priority: 'HIGH',
    status: 'UNDER_REVIEW',
    createdAt: '2026-11-29 16:40'
  }
];

const INITIAL_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: 'log-001',
    adminName: 'Rajesh Varma',
    adminRole: 'SUPER_ADMIN',
    action: 'SYSTEM_BOOTSTRAP',
    module: 'ADMIN_PORTAL',
    targetId: 'ALL',
    details: 'Central Admin Control Hub initialized with multi-role permissions and live storage sync.',
    timestamp: new Date().toISOString()
  }
];

class AdminStorageService {
  private listeners: (() => void)[] = [];

  private get<T>(key: string, fallback: T): T {
    try {
      const stored = localStorage.getItem(`ev_admin_${key}`);
      return stored ? JSON.parse(stored) : fallback;
    } catch {
      return fallback;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`ev_admin_${key}`, JSON.stringify(value));
      this.notify();
    } catch (e) {
      console.error(`Failed to save ev_admin_${key}`, e);
    }
  }

  public subscribe(cb: () => void): () => void {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter(l => l !== cb);
    };
  }

  private notify(): void {
    this.listeners.forEach(cb => cb());
  }

  // Admin User & Session
  getCurrentAdmin(): AdminUser {
    return this.get<AdminUser>('current_user', DEFAULT_ADMIN);
  }

  setCurrentAdmin(admin: AdminUser): void {
    this.set('current_user', admin);
    this.addAuditLog('SESSION_SWITCH', 'AUTHENTICATION', admin.id, `Switched active role to ${admin.roleTitle}`);
  }

  switchRole(role: AdminRole): AdminUser {
    const roleInfo = ROLE_PERMISSIONS[role];
    const current = this.getCurrentAdmin();
    const updated: AdminUser = {
      ...current,
      role,
      roleTitle: roleInfo.title,
      permissions: roleInfo.permissions
    };
    this.setCurrentAdmin(updated);
    return updated;
  }

  // Requests (Section 4 & 5)
  getRequests(): CustomerRequestItem[] {
    return this.get<CustomerRequestItem[]>('requests', INITIAL_REQUESTS);
  }

  assignRequest(requestId: string, vendorId: string, vendorName: string, remarks?: string): void {
    const list = this.getRequests();
    const admin = this.getCurrentAdmin();
    const updated = list.map(req => {
      if (req.id === requestId || req.requestId === requestId) {
        return {
          ...req,
          status: 'ASSIGNED' as const,
          assignedVendorId: vendorId,
          assignedVendorName: vendorName,
          assignedAdminName: admin.name,
          internalRemarks: remarks || req.internalRemarks
        };
      }
      return req;
    });
    this.set('requests', updated);
    this.addAuditLog('ASSIGN_REQUEST', 'REQUEST_INBOX', requestId, `Assigned to ${vendorName} by ${admin.name}`);
  }

  // Vehicles (Section 9)
  getVehicles(): VehicleProductSubmission[] {
    return this.get<VehicleProductSubmission[]>('vehicles', INITIAL_VEHICLES);
  }

  updateVehicleApproval(id: string, status: 'APPROVED' | 'REJECTED' | 'CHANGES_REQUIRED', remarks?: string): void {
    const list = this.getVehicles();
    const admin = this.getCurrentAdmin();
    const updated = list.map(item => {
      if (item.id === id || item.productId === id) {
        return {
          ...item,
          approvalStatus: status,
          adminReviewRemarks: remarks,
          lastUpdated: new Date().toISOString()
        };
      }
      return item;
    });
    this.set('vehicles', updated);
    this.addAuditLog('PRODUCT_DECISION', 'VEHICLE_APPROVALS', id, `Status updated to ${status}. Remarks: ${remarks || 'None'}`);
  }

  // Spares (Section 10)
  getSpareParts(): SparePartProductSubmission[] {
    return this.get<SparePartProductSubmission[]>('spare_parts', INITIAL_SPARES);
  }

  updateSparePartApproval(id: string, status: 'APPROVED' | 'REJECTED' | 'CHANGES_REQUIRED', remarks?: string): void {
    const list = this.getSpareParts();
    const admin = this.getCurrentAdmin();
    const updated = list.map(item => {
      if (item.id === id || item.productId === id) {
        return {
          ...item,
          approvalStatus: status,
          adminReviewRemarks: remarks
        };
      }
      return item;
    });
    this.set('spare_parts', updated);
    this.addAuditLog('SPARE_DECISION', 'PARTS_APPROVALS', id, `Status updated to ${status}. Remarks: ${remarks || 'None'}`);
  }

  // Vendors (Sections 6, 7, 8)
  getVendors(): VendorItem[] {
    return this.get<VendorItem[]>('vendors', INITIAL_VENDORS);
  }

  approveVendor(id: string): void {
    const list = this.getVendors();
    const updated = list.map(v => v.id === id ? { ...v, status: 'APPROVED' as const, isActive: true } : v);
    this.set('vendors', updated);
    this.addAuditLog('VENDOR_APPROVAL', 'VENDOR_NETWORK', id, `Vendor account approved and activated.`);
  }

  suspendVendor(id: string): void {
    const list = this.getVendors();
    const updated = list.map(v => v.id === id ? { ...v, status: 'SUSPENDED' as const, isActive: false } : v);
    this.set('vendors', updated);
    this.addAuditLog('VENDOR_SUSPEND', 'VENDOR_NETWORK', id, `Vendor account suspended.`);
  }

  // Orders & Bookings
  getVehicleOrders(): VehicleOrderRecord[] {
    return this.get<VehicleOrderRecord[]>('v_orders', INITIAL_V_ORDERS);
  }

  getPartsOrders(): SparePartOrderRecord[] {
    return this.get<SparePartOrderRecord[]>('p_orders', INITIAL_P_ORDERS);
  }

  getTestDrives(): TestDriveRecord[] {
    return this.get<TestDriveRecord[]>('test_drives', INITIAL_TEST_DRIVES);
  }

  getQuotations(): QuotationRecord[] {
    return this.get<QuotationRecord[]>('quotations', INITIAL_QUOTES);
  }

  getServiceBookings(): ServiceBookingRecord[] {
    return this.get<ServiceBookingRecord[]>('service_bookings', INITIAL_SERVICES);
  }

  // Financials
  getPayments(): PaymentTransaction[] {
    return this.get<PaymentTransaction[]>('payments', INITIAL_PAYMENTS);
  }

  getSettlements(): SettlementRecord[] {
    return this.get<SettlementRecord[]>('settlements', INITIAL_SETTLEMENTS);
  }

  approveSettlement(id: string, ref: string, adminName: string): void {
    const list = this.getSettlements();
    const updated = list.map(s => s.id === id ? { ...s, status: 'PAID' as const, transactionRef: ref } : s);
    this.set('settlements', updated);
    this.addAuditLog('SETTLEMENT_PAID', 'FINANCE', id, `Disbursed by ${adminName}. Ref: ${ref}`);
  }

  getComplaints(): ComplaintTicket[] {
    return this.get<ComplaintTicket[]>('complaints', INITIAL_COMPLAINTS);
  }

  getAuditLogs(): AuditLogItem[] {
    return this.get<AuditLogItem[]>('audit_logs', INITIAL_AUDIT_LOGS);
  }

  addAuditLog(action: string, module: string, targetId: string, details: string): void {
    const logs = this.getAuditLogs();
    const admin = this.getCurrentAdmin();
    const entry: AuditLogItem = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      adminName: admin.name,
      adminRole: admin.role,
      action,
      module,
      targetId,
      details,
      timestamp: new Date().toISOString()
    };
    this.set('audit_logs', [entry, ...logs].slice(0, 500));
  }

  getDashboardStats(): DashboardStats {
    const requests = this.getRequests();
    const vehicles = this.getVehicles();
    const spares = this.getSpareParts();
    const vendors = this.getVendors();

    const vehicleVendors = vendors.filter(v => v.type === 'VEHICLE_VENDOR');
    const spareVendors = vendors.filter(v => v.type === 'SPARE_PARTS_VENDOR');
    const servicePartners = vendors.filter(v => v.type === 'SERVICE_PARTNER');

    const unassigned = requests.filter(r => r.status === 'NEW' || r.status === 'READY_FOR_ASSIGNMENT').length;
    const assigned = requests.filter(r => r.status === 'ASSIGNED' || r.status === 'IN_PROGRESS').length;
    const completed = requests.filter(r => r.status === 'COMPLETED' || r.status === 'CLOSED').length;

    return {
      totalCustomers: 1248,
      activeCustomers: 1180,
      totalVehicleVendors: vehicleVendors.length,
      pendingVehicleVendorApprovals: vehicleVendors.filter(v => v.status === 'PENDING_APPROVAL').length,
      totalSparePartsVendors: spareVendors.length,
      pendingSparePartsVendorApprovals: spareVendors.filter(v => v.status === 'PENDING_APPROVAL').length,
      totalServicePartners: servicePartners.length,
      pendingServicePartnerApprovals: servicePartners.filter(v => v.status === 'PENDING_APPROVAL').length,
      totalVehicleProducts: vehicles.length,
      pendingVehicleProductApprovals: vehicles.filter(v => v.approvalStatus === 'PENDING_APPROVAL').length,
      approvedVehicleProducts: vehicles.filter(v => v.approvalStatus === 'APPROVED').length,
      totalSparePartsProducts: spares.length,
      pendingSparePartsApprovals: spares.filter(s => s.approvalStatus === 'PENDING_APPROVAL').length,
      approvedSparePartsProducts: spares.filter(s => s.approvalStatus === 'APPROVED').length,
      totalCustomerRequests: requests.length,
      unassignedRequests: unassigned,
      assignedRequests: assigned,
      pendingRequests: requests.filter(r => r.status === 'UNDER_REVIEW' || r.status === 'PENDING_INFO').length,
      completedRequests: completed,
      totalVehicleOrders: 54,
      totalSparePartsOrders: 182,
      totalServiceBookings: 96,
      totalRevenue: 8450000,
      platformCommission: 422500,
      pendingSettlements: 185000
    };
  }
}

export const adminStorage = new AdminStorageService();
