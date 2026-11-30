import React, { useState } from 'react';
import {
  Car,
  Cog,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Battery,
  Gauge,
  Sparkles,
  Search,
  ExternalLink
} from 'lucide-react';
import { VehicleProductSubmission, SparePartProductSubmission, ApprovalStatus } from '../../types/admin';
import { adminStorage } from '../../services/adminStorageService';
import { useAdminAuth } from '../../context/AdminAuthContext';

interface AdminProductApprovalsTabProps {
  initialType?: 'VEHICLES' | 'SPARE_PARTS';
  initialStatus?: string;
}

export const AdminProductApprovalsTab: React.FC<AdminProductApprovalsTabProps> = ({
  initialType = 'VEHICLES',
  initialStatus = 'ALL',
}) => {
  const { admin } = useAdminAuth();
  const [activeType, setActiveType] = useState<'VEHICLES' | 'SPARE_PARTS'>(initialType);
  const [activeStatus, setActiveStatus] = useState<string>(initialStatus);
  const [vehicles, setVehicles] = useState<VehicleProductSubmission[]>(() => adminStorage.getVehicles());
  const [spares, setSpares] = useState<SparePartProductSubmission[]>(() => adminStorage.getSpareParts());

  const handleVehicleDecision = (id: string, status: 'APPROVED' | 'REJECTED' | 'CHANGES_REQUIRED', remarks?: string) => {
    adminStorage.updateVehicleApproval(id, status, remarks);
    setVehicles(adminStorage.getVehicles());
  };

  const handleSpareDecision = (id: string, status: 'APPROVED' | 'REJECTED' | 'CHANGES_REQUIRED', remarks?: string) => {
    adminStorage.updateSparePartApproval(id, status, remarks);
    setSpares(adminStorage.getSpareParts());
  };

  const filteredVehicles = vehicles.filter((v) => {
    if (activeStatus === 'PENDING' && v.approvalStatus !== 'PENDING_APPROVAL') return false;
    if (activeStatus === 'APPROVED' && v.approvalStatus !== 'APPROVED') return false;
    return true;
  });

  const filteredSpares = spares.filter((s) => {
    if (activeStatus === 'PENDING' && s.approvalStatus !== 'PENDING_APPROVAL') return false;
    if (activeStatus === 'APPROVED' && s.approvalStatus !== 'APPROVED') return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h2 className="text-xl font-black text-gray-900">Product Approval Studio</h2>
          </div>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            <strong>Critical Rule #3, #4 & #12:</strong> Every vehicle model and spare part submitted by a vendor must be approved by Admin. Unapproved products remain strictly hidden from customers.
          </p>
        </div>

        {/* Toggle Vehicles / Spare Parts */}
        <div className="flex p-1 bg-gray-100 rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveType('VEHICLES')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeType === 'VEHICLES'
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Vehicles ({vehicles.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveType('SPARE_PARTS')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeType === 'SPARE_PARTS'
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Cog className="w-4 h-4" />
            <span>Spare Parts ({spares.length})</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveStatus('ALL')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeStatus === 'ALL'
              ? 'bg-[#14532D] text-white shadow-xs'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          All Items
        </button>
        <button
          type="button"
          onClick={() => setActiveStatus('PENDING')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeStatus === 'PENDING'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          Pending Review Queue
        </button>
        <button
          type="button"
          onClick={() => setActiveStatus('APPROVED')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeStatus === 'APPROVED'
              ? 'bg-[#16A34A] text-white shadow-xs'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          Approved & Published
        </button>
      </div>

      {/* Vehicles Grid */}
      {activeType === 'VEHICLES' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredVehicles.map((sub) => (
            <div
              key={sub.id}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-black bg-[#14532D] text-white">
                    {sub.productId}
                  </span>
                  <span className="text-xs font-bold text-gray-400">{sub.brand}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                  sub.approvalStatus === 'APPROVED'
                    ? 'bg-emerald-100 text-[#14532D]'
                    : sub.approvalStatus === 'PENDING_APPROVAL'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800'
                }`}>
                  {sub.approvalStatus}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={sub.imageUrl}
                  alt={sub.name}
                  className="w-full sm:w-36 h-28 object-cover rounded-2xl bg-gray-100 shrink-0"
                />
                <div className="space-y-1">
                  <h3 className="text-base font-black text-gray-900">{sub.name}</h3>
                  <p className="text-xs text-gray-500 font-semibold">Vendor: {sub.vendorName}</p>
                  <div className="flex items-center gap-2 text-xs pt-1">
                    <span className="text-gray-400">Ex-Showroom:</span>
                    <span className="font-mono font-bold text-gray-700">₹{sub.exShowroomPrice.toLocaleString('en-IN')}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-emerald-700 font-mono font-black">₹{sub.sellingPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Specifications Matrix */}
              <div className="grid grid-cols-3 gap-2 p-3 bg-gray-50 rounded-2xl text-xs text-center border border-gray-100">
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">ARAI Range</span>
                  <span className="font-extrabold text-[#14532D]">{sub.certifiedRangeKm} km</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">Battery Pack</span>
                  <span className="font-extrabold text-gray-900">{sub.batteryCapacityKwh} kWh</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">Top Speed</span>
                  <span className="font-extrabold text-gray-900">{sub.topSpeedKmh} km/h</span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] text-gray-400">
                  Submitted: {new Date(sub.submissionDate).toLocaleDateString()}
                </span>

                {sub.approvalStatus === 'PENDING_APPROVAL' ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleVehicleDecision(sub.id, 'APPROVED')}
                      className="px-4 py-2 bg-[#16A34A] hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve & Publish</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVehicleDecision(sub.id, 'REJECTED')}
                      className="px-3 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-bold transition-all"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <div className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Approved by Administrator</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Spare Parts Grid */}
      {activeType === 'SPARE_PARTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSpares.map((sub) => (
            <div
              key={sub.id}
              className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all space-y-4"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-black bg-[#14532D] text-white">
                    {sub.sku}
                  </span>
                  <span className="text-xs font-bold text-gray-400">{sub.category}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                  sub.approvalStatus === 'APPROVED'
                    ? 'bg-emerald-100 text-[#14532D]'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {sub.approvalStatus}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={sub.imageUrl}
                  alt={sub.name}
                  className="w-full sm:w-36 h-28 object-cover rounded-2xl bg-gray-100 shrink-0"
                />
                <div className="space-y-1">
                  <h3 className="text-base font-black text-gray-900">{sub.name}</h3>
                  <p className="text-xs text-gray-500 font-semibold">Supplier: {sub.vendorName}</p>
                  <p className="text-xs text-gray-600">
                    <strong>Compatible With:</strong> {sub.compatibleVehicles.join(', ')}
                  </p>
                  <div className="flex items-center gap-2 text-xs pt-1">
                    <span className="text-gray-400">MRP:</span>
                    <span className="font-mono text-gray-400 line-through">₹{sub.mrp.toLocaleString('en-IN')}</span>
                    <span className="text-emerald-700 font-mono font-black">₹{sub.sellingPrice.toLocaleString('en-IN')}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-600 font-bold">{sub.stock} Units in Stock</span>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-[10px] text-gray-400">
                  Warranty: {sub.warrantyMonths} Months
                </span>

                {sub.approvalStatus === 'PENDING_APPROVAL' ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSpareDecision(sub.id, 'APPROVED')}
                      className="px-4 py-2 bg-[#16A34A] hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
                    >
                      ✓ Approve Part
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpareDecision(sub.id, 'REJECTED')}
                      className="px-3 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-bold"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span className="text-xs font-bold text-emerald-800">✓ Verified & Live on Storefront</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
