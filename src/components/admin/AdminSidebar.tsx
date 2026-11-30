import React, { useState } from 'react';
import {
  LayoutDashboard,
  Inbox,
  UserCheck,
  Car,
  Cog,
  Store,
  Wrench,
  ShieldCheck,
  FileText,
  Gauge,
  ShoppingCart,
  PackageCheck,
  CalendarCheck,
  Users,
  Layers,
  MapPin,
  CreditCard,
  Percent,
  Briefcase,
  Tag,
  LifeBuoy,
  Star,
  Bell,
  Globe,
  BarChart3,
  Lock,
  ShieldAlert,
  Sliders,
  ChevronDown,
  LogOut,
  Search,
  Zap
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export interface MenuItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  hasDropdown: boolean;
  badge?: number | string;
  badgeColor?: string;
  subMenus?: { id: string; label: string; badge?: number | string }[];
}

export const ADMIN_MENU_ITEMS: MenuItem[] = [
  // 1. Dashboard
  {
    id: 'dashboard',
    title: 'Dashboard Hub',
    icon: LayoutDashboard,
    hasDropdown: true,
    subMenus: [
      { id: 'OVERVIEW', label: 'Executive Overview & KPIs' },
      { id: 'LIVE_PULSE', label: 'Live Operations Pulse' }
    ]
  },
  // 2. Central Customer Requests (Core Rule #1)
  {
    id: 'requests',
    title: 'Customer Requests Desk',
    icon: Inbox,
    hasDropdown: true,
    badge: '4 New',
    badgeColor: 'bg-amber-500 text-white',
    subMenus: [
      { id: 'ALL', label: 'All Incoming Requests' },
      { id: 'UNASSIGNED', label: '🚨 Unassigned Queue', badge: 2 },
      { id: 'VEHICLE_ENQUIRY', label: 'Vehicle Enquiries' },
      { id: 'VEHICLE_QUOTATION', label: 'Vehicle Quotation Requests' },
      { id: 'TEST_DRIVE', label: 'Test Drive Requests' },
      { id: 'VEHICLE_PURCHASE', label: 'Vehicle Purchase Enquiries' },
      { id: 'SPARE_PARTS_ENQUIRY', label: 'Spare Parts Enquiries' },
      { id: 'SPARE_PARTS_PURCHASE', label: 'Spare Parts Orders' },
      { id: 'SERVICE_BOOKING', label: 'Service Booking Requests' },
      { id: 'REPAIR_REQUEST', label: 'Repair Requests' },
      { id: 'GENERAL_ENQUIRY', label: 'General Customer Enquiries' },
      { id: 'COMPLAINT_SUPPORT', label: 'Support & Complaints' }
    ]
  },
  // 3. Central Request Assignment (Core Rule #2)
  {
    id: 'assignments',
    title: 'Request Assignment Desk',
    icon: UserCheck,
    hasDropdown: true,
    subMenus: [
      { id: 'PENDING', label: 'Pending Assignment Queue' },
      { id: 'MANUAL_ASSIGN', label: 'Manual Dealer Assignment' },
      { id: 'SERVICE_ASSIGN', label: 'Service Partner Assignment' },
      { id: 'REASSIGNMENT', label: 'Reassignment Queue' },
      { id: 'REJECTED_BY_VENDOR', label: 'Vendor Rejected Requests' },
      { id: 'HISTORY', label: 'Assignment Audit Trail' }
    ]
  },
  // 4. Vehicle Product Approvals (Core Rule #3)
  {
    id: 'vehicle-approvals',
    title: 'Vehicle Product Approvals',
    icon: Car,
    hasDropdown: true,
    badge: '1 Pending',
    badgeColor: 'bg-[#B7F34A] text-[#14532D]',
    subMenus: [
      { id: 'PENDING', label: 'Pending Vehicle Approvals' },
      { id: 'APPROVED', label: 'Approved Live Vehicles' },
      { id: 'CHANGES_REQUIRED', label: 'Changes Requested' },
      { id: 'REJECTED', label: 'Rejected Applications' },
      { id: 'SPECS_VERIFICATION', label: 'Battery / ARAI Verification' }
    ]
  },
  // 5. Spare Parts Approvals (Core Rule #4)
  {
    id: 'parts-approvals',
    title: 'Spare Parts Approvals',
    icon: Cog,
    hasDropdown: true,
    subMenus: [
      { id: 'PENDING', label: 'Pending Parts Approvals' },
      { id: 'APPROVED', label: 'Approved Spare Parts' },
      { id: 'COMPATIBILITY_CHECK', label: 'Compatibility Verification' },
      { id: 'REJECTED', label: 'Rejected Parts' }
    ]
  },
  // 6. Vehicle Vendors
  {
    id: 'vehicle-vendors',
    title: 'Vehicle Vendor Network',
    icon: Store,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Vehicle Vendors' },
      { id: 'APPLICATIONS', label: 'New Dealership Applications' },
      { id: 'ACTIVE', label: 'Active Dealers' },
      { id: 'SUSPENDED', label: 'Suspended Dealers' }
    ]
  },
  // 7. Spare Parts Vendors
  {
    id: 'parts-vendors',
    title: 'Spare Parts Suppliers',
    icon: Wrench,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Parts Suppliers' },
      { id: 'ACTIVE', label: 'Active Suppliers' },
      { id: 'DOCUMENTS', label: 'KYC & GST Verification' }
    ]
  },
  // 8. Service Partner Network
  {
    id: 'service-partners',
    title: 'Service Partner Network',
    icon: ShieldCheck,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Service Partners' },
      { id: 'HOME_SERVICE', label: 'Doorstep Mobile Vans Fleet' },
      { id: 'WORKSHOPS', label: 'Authorized Workshops' },
      { id: 'TECHNICIANS', label: 'Technician Rosters' }
    ]
  },
  // 9. Quotation Management
  {
    id: 'quotations',
    title: 'Quotation Management',
    icon: FileText,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Quotations' },
      { id: 'PENDING_REVIEW', label: 'Pending Review' },
      { id: 'SENT_TO_CUSTOMER', label: 'Sent to Customer' }
    ]
  },
  // 10. Test Drive Management
  {
    id: 'test-drives',
    title: 'Test Drive Management',
    icon: Gauge,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Test Drives' },
      { id: 'SCHEDULED', label: 'Confirmed Schedules' },
      { id: 'COMPLETED', label: 'Completed Drives' }
    ]
  },
  // 11. Vehicle Orders Desk
  {
    id: 'vehicle-orders',
    title: 'Vehicle Orders Desk',
    icon: ShoppingCart,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Vehicle Orders' },
      { id: 'BOOKING_PAID', label: 'Token Booking Paid' },
      { id: 'DELIVERED', label: 'Delivered Handovers' }
    ]
  },
  // 12. Spare Parts Orders
  {
    id: 'parts-orders',
    title: 'Spare Parts Orders',
    icon: PackageCheck,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Parts Orders' },
      { id: 'SHIPPED', label: 'In-Transit Shipments' },
      { id: 'RETURNS', label: 'Return Requests' }
    ]
  },
  // 13. Service Booking Desk
  {
    id: 'service-bookings',
    title: 'Service Booking Desk',
    icon: CalendarCheck,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Service Bookings' },
      { id: 'DISPATCHED', label: 'Technician on Way' },
      { id: 'COMPLETED', label: 'Completed Jobs' }
    ]
  },
  // 14. Customer CRM Directory
  {
    id: 'customers',
    title: 'Customer Directory (CRM)',
    icon: Users,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Registered Customers' },
      { id: 'ACTIVE', label: 'Active EV Buyers' },
      { id: 'GARAGE', label: 'Saved EV Garages' }
    ]
  },
  // 15. Product Categories Matrix
  {
    id: 'categories',
    title: 'Categories & Taxonomy',
    icon: Layers,
    hasDropdown: true,
    subMenus: [
      { id: 'VEHICLE', label: 'Vehicle Segments (2W/3W/LCV)' },
      { id: 'SPARE_PARTS', label: 'Spare Parts Categories' },
      { id: 'BRANDS', label: 'Verified OEM Brands' }
    ]
  },
  // 16. Territory & PIN Codes
  {
    id: 'locations',
    title: 'Territory & PIN Coverage',
    icon: MapPin,
    hasDropdown: true,
    subMenus: [
      { id: 'CITIES', label: 'States & Operational Cities' },
      { id: 'PINCODES', label: 'PIN Code Coverage Radius' }
    ]
  },
  // 17. Payment & Gateway Ledger
  {
    id: 'payments',
    title: 'Payment Transactions',
    icon: CreditCard,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Gateway Transactions' },
      { id: 'REFUNDS', label: 'Customer Refunds' }
    ]
  },
  // 18. Commission Engine
  {
    id: 'commissions',
    title: 'Commission Engine',
    icon: Percent,
    hasDropdown: true,
    subMenus: [
      { id: 'VEHICLE', label: 'Vehicle Sales Commission' },
      { id: 'SERVICES', label: 'Service Booking Commission' },
      { id: 'RATES', label: 'Vendor Specific Rates' }
    ]
  },
  // 19. Settlement & Disbursals
  {
    id: 'settlements',
    title: 'Settlement & Payouts',
    icon: Briefcase,
    hasDropdown: true,
    badge: '₹1.85L',
    badgeColor: 'bg-emerald-700 text-white',
    subMenus: [
      { id: 'PENDING', label: 'Pending Settlement Requests' },
      { id: 'PAID', label: 'Completed Bank Settlements' }
    ]
  },
  // 20. Offers & Promotions
  {
    id: 'promotions',
    title: 'Coupons & Promotions',
    icon: Tag,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Active Coupons' },
      { id: 'CREATE', label: 'Create New Discount Code' }
    ]
  },
  // 21. Complaints & Disputes
  {
    id: 'complaints',
    title: 'Complaints & Dispute Desk',
    icon: LifeBuoy,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'All Grievance Tickets' },
      { id: 'RESOLVED', label: 'Resolved Tickets' }
    ]
  },
  // 22. Reviews Moderation
  {
    id: 'reviews',
    title: 'Reviews & Ratings Desk',
    icon: Star,
    hasDropdown: true,
    subMenus: [
      { id: 'VEHICLES', label: 'Vehicle Product Reviews' },
      { id: 'SPARE_PARTS', label: 'Spare Parts Reviews' }
    ]
  },
  // 23. Broadcast Notifications
  {
    id: 'notifications',
    title: 'Notification Center',
    icon: Bell,
    hasDropdown: true,
    subMenus: [
      { id: 'BROADCAST', label: 'Send Push / SMS Broadcast' },
      { id: 'LOGS', label: 'Sent Notification History' }
    ]
  },
  // 24. Website Content (CMS)
  {
    id: 'cms',
    title: 'CMS & Platform Content',
    icon: Globe,
    hasDropdown: true,
    subMenus: [
      { id: 'BANNERS', label: 'Homepage Banners & Hero CMS' },
      { id: 'POLICIES', label: 'Policies, Terms & FAQs' }
    ]
  },
  // 25. Business Intelligence & Reports
  {
    id: 'reports',
    title: 'Reports & Analytics BI',
    icon: BarChart3,
    hasDropdown: true,
    subMenus: [
      { id: 'REVENUE', label: 'Revenue & Sales BI' },
      { id: 'EXPORT', label: 'CSV / Excel Data Exporter' }
    ]
  },
  // 26. Admin Users & RBAC
  {
    id: 'staff',
    title: 'Admin Users & RBAC',
    icon: Lock,
    hasDropdown: true,
    subMenus: [
      { id: 'ALL', label: 'Admin Staff Directory' },
      { id: 'ROLES', label: 'Role & Permission Matrix' }
    ]
  },
  // 27. Security Audit Trail
  {
    id: 'audit-logs',
    title: 'Security Audit Trail',
    icon: ShieldAlert,
    hasDropdown: true,
    badge: 'Live',
    badgeColor: 'bg-emerald-900 text-emerald-300',
    subMenus: [
      { id: 'ALL', label: 'All Administrative Logs' },
      { id: 'AUTH', label: 'Session & Login Audit' }
    ]
  },
  // 28. System Settings
  {
    id: 'settings',
    title: 'System Settings',
    icon: Sliders,
    hasDropdown: true,
    subMenus: [
      { id: 'GENERAL', label: 'Brand & Platform Identity' },
      { id: 'GATEWAY', label: 'Payment Gateway Configuration' }
    ]
  }
];

export interface AdminSidebarProps {
  activeTab: string;
  activeSubTab?: string;
  onSelectTab: (tabId: string, subTabId?: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  activeSubTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile
}) => {
  const { logout, admin } = useAdminAuth();
  const [searchFilter, setSearchFilter] = useState('');
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    [activeTab]: true
  });

  const toggleDropdown = (menuId: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuId]: !prev[menuId]
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    ADMIN_MENU_ITEMS.forEach((item) => {
      if (item.hasDropdown) all[item.id] = true;
    });
    setExpandedMenus(all);
  };

  const collapseAll = () => {
    setExpandedMenus({});
  };

  const filteredItems = ADMIN_MENU_ITEMS.filter((item) => {
    if (!searchFilter.trim()) return true;
    const q = searchFilter.toLowerCase();
    const matchesTitle = item.title.toLowerCase().includes(q);
    const matchesSub = item.subMenus?.some((s) => s.label.toLowerCase().includes(q));
    return matchesTitle || matchesSub;
  });

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-[#0d381e]/60 z-40 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-[#14532D] text-white flex flex-col justify-between shadow-2xl transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-emerald-900/80 bg-[#0d381e] shrink-0 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#16A34A] to-[#B7F34A] flex items-center justify-center text-[#14532D] shadow-md">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-white flex items-center gap-2">
                <span>VIDYUTVA EV</span>
                <span className="text-[10px] bg-[#B7F34A] text-[#14532D] px-1.5 py-0.5 rounded font-extrabold uppercase">
                  ADMIN
                </span>
              </div>
              <div className="text-[11px] text-emerald-300 font-medium">28 Master Modules</div>
            </div>
          </div>

          {/* Quick Search in Sidebar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter modules..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-emerald-950/60 border border-emerald-800/80 rounded-xl text-xs text-white placeholder-emerald-400/60 focus:outline-none focus:ring-1 focus:ring-[#B7F34A]"
            />
          </div>

          {/* Expand / Collapse Controls */}
          <div className="flex items-center justify-between text-[10px] text-emerald-300 font-bold px-1">
            <button type="button" onClick={expandAll} className="hover:text-white">
              + Expand All
            </button>
            <span className="text-emerald-700">•</span>
            <button type="button" onClick={collapseAll} className="hover:text-white">
              − Collapse All
            </button>
          </div>
        </div>

        {/* Scrollable Navigation List with Dropdown Accordions */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 text-xs custom-scrollbar">
          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            const isOpen = !!expandedMenus[item.id];

            return (
              <div key={item.id} className="rounded-xl overflow-hidden transition-all">
                {/* Main Menu Item Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    if (item.hasDropdown) {
                      toggleDropdown(item.id);
                    } else {
                      onSelectTab(item.id);
                      if (mobileOpen) onCloseMobile();
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-bold transition-all text-left ${
                    isSelected
                      ? 'bg-emerald-900/90 text-white border-l-4 border-[#B7F34A] shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#B7F34A]' : 'text-emerald-300'}`} />
                    <span className="truncate">{item.title}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {item.badge && (
                      <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${item.badgeColor || 'bg-emerald-950 text-emerald-300'}`}>
                        {item.badge}
                      </span>
                    )}
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-emerald-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    )}
                  </div>
                </button>

                {/* Submenu Dropdown Container */}
                {item.hasDropdown && isOpen && item.subMenus && (
                  <div className="mt-1 ml-4 pl-3 border-l-2 border-emerald-800/80 space-y-1 py-1">
                    {item.subMenus.map((sub) => {
                      const isSubActive = isSelected && activeSubTab === sub.id;

                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            onSelectTab(item.id, sub.id);
                            if (mobileOpen) onCloseMobile();
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all text-left ${
                            isSubActive
                              ? 'bg-[#16A34A] text-white font-extrabold shadow-sm'
                              : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
                          }`}
                        >
                          <span className="truncate">{sub.label}</span>
                          {sub.badge && (
                            <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#B7F34A] text-[#14532D]">
                              {sub.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-emerald-900/80 bg-[#0d381e] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center font-bold text-xs ring-2 ring-[#B7F34A]/50 shrink-0">
              {admin.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{admin.name}</p>
              <p className="text-[10px] text-[#B7F34A] font-semibold truncate">{admin.roleTitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="p-1.5 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
};
