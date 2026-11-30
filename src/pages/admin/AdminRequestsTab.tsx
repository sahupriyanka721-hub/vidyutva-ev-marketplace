import React, { useState } from 'react';
import {
  Inbox,
  Search,
  Filter,
  UserCheck,
  Clock,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  X,
  Send,
  Building2,
  Wrench
} from 'lucide-react';
import { CustomerRequestItem, RequestStatus, PriorityLevel } from '../../types/admin';
import { adminStorage } from '../../services/adminStorageService';
import { useAdminAuth } from '../../context/AdminAuthContext';

interface AdminRequestsTabProps {
  initialSubTab?: string;
}

export const AdminRequestsTab: React.FC<AdminRequestsTabProps> = ({ initialSubTab = 'ALL' }) => {
  const { admin } = useAdminAuth();
  const [requests, setRequests] = useState<CustomerRequestItem[]>(() => adminStorage.getRequests());
  const vendors = adminStorage.getVendors();
  const [selectedSubTab, setSelectedSubTab] = useState<string>(initialSubTab);
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State for Manual Assignment
  const [assigningReq, setAssigningReq] = useState<CustomerRequestItem | null>(null);
  const [selectedVendorId, setSelectedVendorId] = useState('');
  const [remarks, setRemarks] = useState('');

  const filteredRequests = requests.filter((r) => {
    if (selectedSubTab === 'UNASSIGNED') {
      if (r.status !== 'NEW' && r.status !== 'READY_FOR_ASSIGNMENT') return false;
    } else if (selectedSubTab !== 'ALL' && r.type !== selectedSubTab && r.status !== selectedSubTab) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = r.requestId.toLowerCase().includes(q);
      const matchCustomer = r.customerName.toLowerCase().includes(q);
      const matchPhone = r.customerPhone.includes(q);
      const matchCity = r.city.toLowerCase().includes(q);
      const matchDetails = r.productOrServiceDetails.toLowerCase().includes(q);
      if (!matchId && !matchCustomer && !matchPhone && !matchCity && !matchDetails) return false;
    }

    return true;
  });

  const openAssignModal = (req: CustomerRequestItem) => {
    setAssigningReq(req);
    setSelectedVendorId(vendors[0]?.id || '');
    setRemarks('');
  };

  const handleConfirmAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningReq || !selectedVendorId) return;

    const vendor = vendors.find((v) => v.id === selectedVendorId);
    if (!vendor) return;

    adminStorage.assignRequest(assigningReq.id, vendor.id, vendor.businessName, remarks);
    setRequests(adminStorage.getRequests());
    setAssigningReq(null);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h2 className="text-xl font-black text-gray-900">Central Customer Request Management</h2>
          </div>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            <strong>Mandatory Rule #1 & #2:</strong> All enquiries, quotes, test drives, and bookings must first arrive in this central admin inbox. Review details and assign to verified vendors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-[#14532D] text-xs font-bold border border-emerald-200">
            Total Requests: {requests.length}
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            type="button"
            onClick={() => setSelectedSubTab('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedSubTab === 'ALL'
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Requests ({requests.length})
          </button>

          <button
            type="button"
            onClick={() => setSelectedSubTab('UNASSIGNED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedSubTab === 'UNASSIGNED'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            🚨 Unassigned Queue
          </button>
        </div>

        <div className="w-full md:w-72">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, name, PIN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gray-200 space-y-2">
            <Inbox className="w-8 h-8 text-gray-300 mx-auto" />
            <p className="text-sm font-bold text-gray-700">No requests match this filter.</p>
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-[#14532D] text-white">
                    {req.requestId}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900">
                    {req.type.replace(/_/g, ' ')}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    req.priority === 'URGENT'
                      ? 'bg-rose-100 text-rose-700 font-extrabold'
                      : req.priority === 'HIGH'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {req.priority}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-gray-400">Created:</span>
                  <span className="font-semibold text-gray-700">{new Date(req.createdAt).toLocaleString()}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                    req.status === 'ASSIGNED'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}>
                    Status: {req.status}
                  </span>
                </div>
              </div>

              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-2">
                  <h3 className="text-base font-extrabold text-gray-900">{req.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{req.description}</p>
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-700">
                    <strong>Requested Details:</strong> {req.productOrServiceDetails}
                    {req.preferredDateTime && (
                      <span className="block mt-1 text-emerald-800 font-semibold">
                        🗓️ Preferred Slot: {req.preferredDateTime}
                      </span>
                    )}
                  </div>
                </div>

                {/* Customer Details & Actions */}
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-3 text-xs">
                  <div className="space-y-1">
                    <span className="font-bold text-gray-400 text-[10px] uppercase">Customer Identity</span>
                    <p className="font-extrabold text-gray-900">{req.customerName}</p>
                    <p className="text-gray-600 flex items-center gap-1.5"><Phone className="w-3 h-3 text-[#16A34A]" /> {req.customerPhone}</p>
                    <p className="text-gray-600 flex items-center gap-1.5"><Mail className="w-3 h-3 text-gray-400" /> {req.customerEmail}</p>
                    <p className="text-gray-600 flex items-center gap-1.5"><MapPin className="w-3 h-3 text-gray-400" /> {req.city} - {req.pincode}</p>
                  </div>

                  <div className="pt-2 border-t border-gray-200">
                    {req.assignedVendorName ? (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Assigned Vendor</span>
                        <p className="font-bold text-emerald-800">✓ {req.assignedVendorName}</p>
                        <button
                          type="button"
                          onClick={() => openAssignModal(req)}
                          className="w-full mt-2 py-1.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-xl text-xs font-bold transition-colors"
                        >
                          Reassign Vendor
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openAssignModal(req)}
                        className="w-full py-2.5 bg-[#14532D] hover:bg-[#0d381e] text-white rounded-xl text-xs font-extrabold shadow-sm transition-all"
                      >
                        ⚡ Assign to Verified Vendor →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Manual Assignment Modal (Section 5) */}
      {assigningReq && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmAssignment}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 space-y-4 animate-in fade-in zoom-in-95"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  Assignment Engine
                </span>
                <h3 className="text-base font-black text-gray-900 mt-1">
                  Assign Request {assigningReq.requestId}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAssigningReq(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl text-xs space-y-1">
              <p><strong>Customer:</strong> {assigningReq.customerName} ({assigningReq.city} - {assigningReq.pincode})</p>
              <p><strong>Request:</strong> {assigningReq.title}</p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700">Select Verified Vendor or Service Partner</label>
              <select
                value={selectedVendorId}
                onChange={(e) => setSelectedVendorId(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
              >
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.businessName} ({v.type.replace(/_/g, ' ')}) - {v.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700">Internal Remarks / SLA Instructions</label>
              <textarea
                rows={3}
                placeholder="Add special instructions or delivery turnaround for the vendor..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAssigningReq(null)}
                className="px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-xs font-bold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#16A34A] hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-sm"
              >
                Confirm Assignment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
