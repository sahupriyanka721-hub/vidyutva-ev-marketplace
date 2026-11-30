import React, { useState } from 'react';
import {
  Store,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Star,
  Users,
  Search,
  Building2
} from 'lucide-react';
import { VendorItem, VendorType } from '../../types/admin';
import { adminStorage } from '../../services/adminStorageService';
import { useAdminAuth } from '../../context/AdminAuthContext';

interface AdminVendorsTabProps {
  initialType?: VendorType;
}

export const AdminVendorsTab: React.FC<AdminVendorsTabProps> = ({
  initialType = 'VEHICLE_VENDOR',
}) => {
  const { admin } = useAdminAuth();
  const [vendors, setVendors] = useState<VendorItem[]>(() => adminStorage.getVendors());
  const [activeType, setActiveType] = useState<VendorType>(initialType);
  const [search, setSearch] = useState('');

  const filtered = vendors.filter((v) => {
    if (v.type !== activeType) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = v.name.toLowerCase().includes(q);
      const matchBusiness = v.businessName.toLowerCase().includes(q);
      const matchCity = v.city.toLowerCase().includes(q);
      const matchPhone = v.phone.includes(q);
      if (!matchName && !matchBusiness && !matchCity && !matchPhone) return false;
    }
    return true;
  });

  const handleApprove = (id: string) => {
    adminStorage.approveVendor(id);
    setVendors(adminStorage.getVendors());
  };

  const handleSuspend = (id: string) => {
    adminStorage.suspendVendor(id);
    setVendors(adminStorage.getVendors());
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h2 className="text-xl font-black text-gray-900">Vendor & Partner Network Control</h2>
          </div>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            <strong>Rule #5 & #6:</strong> Only verified, active Vehicle Vendors, Parts Manufacturers, and Service Partners can receive customer requests and list products.
          </p>
        </div>

        {/* Vendor Type Tabs */}
        <div className="flex p-1 bg-gray-100 rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveType('VEHICLE_VENDOR')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeType === 'VEHICLE_VENDOR'
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Vehicle Dealers</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveType('SPARE_PARTS_VENDOR')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeType === 'SPARE_PARTS_VENDOR'
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Spare Parts Suppliers</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveType('SERVICE_PARTNER')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeType === 'SERVICE_PARTNER'
                ? 'bg-[#14532D] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Service Garages</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between gap-4">
        <div className="w-full max-w-md relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search business name, contact person, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
          />
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xs hover:border-emerald-200 transition-all space-y-4"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#14532D] text-white">
                {vendor.vendorCode}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                vendor.status === 'APPROVED'
                  ? 'bg-emerald-100 text-[#14532D]'
                  : 'bg-amber-100 text-amber-800'
              }`}>
                {vendor.status}
              </span>
            </div>

            <div>
              <h3 className="text-base font-black text-gray-900">{vendor.businessName}</h3>
              <p className="text-xs text-gray-500 font-semibold">Contact: {vendor.name}</p>
            </div>

            <div className="space-y-1.5 text-xs text-gray-600 bg-gray-50 p-3 rounded-2xl border border-gray-100">
              <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#16A34A]" /> {vendor.phone}</p>
              <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-400" /> {vendor.email}</p>
              <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-gray-400" /> {vendor.city}</p>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <div>
                <span className="text-[10px] text-gray-400 block">Rating</span>
                <span className="font-extrabold text-amber-600 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> {vendor.averageRating || 'New'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block">Products / SKUs</span>
                <span className="font-extrabold text-gray-900">{vendor.totalProducts}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block">Delivered Orders</span>
                <span className="font-extrabold text-gray-900">{vendor.totalOrders}</span>
              </div>
            </div>

            {vendor.status === 'PENDING_APPROVAL' ? (
              <button
                type="button"
                onClick={() => handleApprove(vendor.id)}
                className="w-full py-2 bg-[#16A34A] hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all"
              >
                ✓ Verify Documents & Approve Partner
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="flex-1 text-center py-2 text-xs font-bold text-emerald-800 bg-emerald-50 rounded-xl">
                  ✓ Verified Active Partner
                </div>
                <button
                  type="button"
                  onClick={() => handleSuspend(vendor.id)}
                  className="px-3 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-bold"
                >
                  Suspend
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
