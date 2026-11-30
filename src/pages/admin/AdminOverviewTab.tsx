import React from 'react';
import {
  Inbox,
  ShieldCheck,
  Building2,
  TrendingUp,
  ArrowRight,
  Clock,
  CheckCircle2,
  Users,
  Wrench,
  ShoppingBag,
  Zap
} from 'lucide-react';
import { adminStorage } from '../../services/adminStorageService';
import { useAdminAuth } from '../../context/AdminAuthContext';

interface AdminOverviewTabProps {
  onNavigateTab: (tabId: string, subTabId?: string) => void;
}

export const AdminOverviewTab: React.FC<AdminOverviewTabProps> = ({ onNavigateTab }) => {
  const { admin } = useAdminAuth();
  const stats = adminStorage.getDashboardStats();
  const requests = adminStorage.getRequests();
  const vehicles = adminStorage.getVehicles();
  const auditLogs = adminStorage.getAuditLogs().slice(0, 5);

  const pendingRequests = requests.filter(r => r.status === 'NEW' || r.status === 'READY_FOR_ASSIGNMENT');
  const pendingApprovals = vehicles.filter(v => v.approvalStatus === 'PENDING_APPROVAL');

  return (
    <div className="space-y-6 pb-12">
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-[#14532D] via-[#16A34A] to-[#0d381e] rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-[#B7F34A]">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>EV Mobility Central Platform</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white">Live Central Hub</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Good Morning, {admin.name}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
              Operating as <strong className="text-white underline">{admin.roleTitle}</strong>. 
              Review incoming customer requests, approve vehicle and parts submissions, and disburse partner settlements.
            </p>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0">
            {stats.unassignedRequests > 0 && (
              <button
                type="button"
                onClick={() => onNavigateTab('requests', 'UNASSIGNED')}
                className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-md flex items-center justify-between gap-3 transition-transform hover:scale-102"
              >
                <span>🚨 {stats.unassignedRequests} Unassigned Requests</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            {stats.pendingVehicleProductApprovals > 0 && (
              <button
                type="button"
                onClick={() => onNavigateTab('vehicle-approvals', 'PENDING')}
                className="px-4 py-2.5 rounded-2xl bg-[#B7F34A] hover:bg-lime-400 text-[#14532D] font-extrabold text-xs shadow-md flex items-center justify-between gap-3 transition-transform hover:scale-102"
              >
                <span>🛡️ {stats.pendingVehicleProductApprovals} Pending Approvals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Primary KPI Grid (Section 3 Requirements) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Customer Requests */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Central Requests</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center">
              <Inbox className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-gray-900">{stats.totalCustomerRequests}</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                {stats.unassignedRequests} Unassigned
              </span>
              <span className="text-xs font-semibold text-gray-400">
                • {stats.assignedRequests} Active
              </span>
            </div>
          </div>
        </div>

        {/* KPI 2: Product Approvals */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Product Approvals</span>
            <div className="w-9 h-9 rounded-xl bg-lime-50 text-[#14532D] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-gray-900">
              {stats.pendingVehicleProductApprovals + stats.pendingSparePartsApprovals}
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                {stats.approvedVehicleProducts + stats.approvedSparePartsProducts} Approved
              </span>
              <span className="text-xs font-semibold text-gray-400">
                • Mandatory Review
              </span>
            </div>
          </div>
        </div>

        {/* KPI 3: Verified Vendors & Fleet */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Active Network</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-gray-900">
              {stats.totalVehicleVendors + stats.totalSparePartsVendors + stats.totalServicePartners}
            </span>
            <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500">
              <span className="font-semibold">{stats.totalVehicleVendors} Vehicle</span>
              <span>•</span>
              <span className="font-semibold">{stats.totalServicePartners} Service</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Platform GMV */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">Platform GMV</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#14532D] flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl font-black text-gray-900">
              ₹{(stats.totalRevenue / 100000).toFixed(1)}L
            </span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                ₹{(stats.platformCommission / 1000).toFixed(0)}k Commission
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Workflow Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Urgent Requests requiring Admin Assignment */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-gray-900">
                  Central Request Inbox (Pending Review)
                </h3>
                <p className="text-xs text-gray-500">
                  Requests received from customers across India awaiting Admin verification & assignment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('requests', 'ALL')}
                className="text-xs font-bold text-[#16A34A] hover:text-emerald-800 flex items-center gap-1"
              >
                <span>View All ({requests.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Request Cards List */}
            <div className="space-y-3">
              {pendingRequests.map(req => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-emerald-50/20 hover:border-emerald-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#14532D] text-white">
                        {req.requestId}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        req.priority === 'URGENT'
                          ? 'bg-rose-100 text-rose-700 font-extrabold'
                          : req.priority === 'HIGH'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {req.priority}
                      </span>
                      <span className="text-xs font-bold text-gray-900 truncate">
                        {req.title}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 line-clamp-1">
                      {req.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400">
                      <span>👤 {req.customerName} ({req.customerPhone})</span>
                      <span>📍 {req.city} ({req.pincode})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigateTab('assignments', 'PENDING')}
                      className="px-3.5 py-2 rounded-xl bg-[#14532D] hover:bg-[#0d381e] text-white font-bold text-xs shadow-sm transition-all"
                    >
                      Assign Vendor →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Vehicle Submissions Review */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-gray-900">
                  Mandatory Vehicle Product Approvals
                </h3>
                <p className="text-xs text-gray-500">
                  Models submitted by Vehicle Vendors that remain hidden from customers until verified by Admin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('vehicle-approvals', 'PENDING')}
                className="text-xs font-bold text-[#16A34A] hover:text-emerald-800 flex items-center gap-1"
              >
                <span>Open Approval Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vehicles.map(sub => (
                <div
                  key={sub.id}
                  className="rounded-2xl border border-gray-100 overflow-hidden bg-gray-50/40 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{sub.productId}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                      sub.approvalStatus === 'APPROVED'
                        ? 'bg-emerald-100 text-[#14532D]'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {sub.approvalStatus}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold text-gray-900">{sub.name}</h4>
                    <p className="text-xs text-gray-500">OEM: {sub.vendorName}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] bg-white p-2.5 rounded-xl border border-gray-100">
                    <div>
                      <span className="text-gray-400 block text-[10px]">Certified Range</span>
                      <strong className="text-gray-800 font-bold">{sub.certifiedRangeKm} km</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px]">Selling Price</span>
                      <strong className="text-[#14532D] font-mono font-bold">₹{sub.sellingPrice.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>

                  {sub.approvalStatus === 'PENDING_APPROVAL' ? (
                    <button
                      type="button"
                      onClick={() => onNavigateTab('vehicle-approvals', 'PENDING')}
                      className="w-full py-2 bg-[#16A34A] hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                    >
                      Inspect & Approve →
                    </button>
                  ) : (
                    <div className="text-center py-1.5 text-xs font-semibold text-emerald-700">
                      ✓ Published Live on Storefront
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Platform Audit Logs & Quick Stats */}
        <div className="space-y-6">
          {/* Audit Logs Stream */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-gray-900">
                Immutable Audit Trail
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-[#14532D]">
                Live Log
              </span>
            </div>

            <div className="space-y-3">
              {auditLogs.map(log => (
                <div key={log.id} className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#14532D]">{log.action}</span>
                    <span className="text-gray-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-xs text-gray-700 line-clamp-2">{log.details}</p>
                  <p className="text-[10px] text-gray-400 font-medium">By: {log.adminName}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Status Pulse */}
          <div className="bg-[#14532D] text-white rounded-3xl p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B7F34A] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#B7F34A]">
                  Operational Status
                </span>
              </div>
              <span className="text-[10px] text-emerald-300">24+ Cities Active</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-emerald-800">
                <span className="text-emerald-200">Doorstep Mobile Vans</span>
                <span className="font-bold text-white">4 Active in Field</span>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-800">
                <span className="text-emerald-200">Verified OEM Dealers</span>
                <span className="font-bold text-white">{stats.totalVehicleVendors} Hubs</span>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-800">
                <span className="text-emerald-200">Spare Parts Warehouses</span>
                <span className="font-bold text-white">{stats.totalSparePartsVendors} Verified</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-emerald-200">Assignment Policy</span>
                <span className="font-bold text-[#B7F34A]">Strictly Admin First</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
