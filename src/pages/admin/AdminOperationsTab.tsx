import React, { useState } from 'react';
import {
  Layers,
  MapPin,
  LifeBuoy,
  Star,
  Tag,
  Bell,
  Globe,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Search,
  ExternalLink,
  Users
} from 'lucide-react';
import { adminStorage } from '../../services/adminStorageService';

interface AdminOperationsTabProps {
  initialSubTab?: string;
  operationType?: 'CATEGORIES' | 'CUSTOMERS' | 'LOCATIONS' | 'COMPLAINTS' | 'REVIEWS' | 'PROMOTIONS' | 'NOTIFICATIONS' | 'CMS';
}

export const AdminOperationsTab: React.FC<AdminOperationsTabProps> = ({
  initialSubTab = 'ALL',
  operationType = 'CATEGORIES',
}) => {
  const [activeType, setActiveType] = useState(operationType);
  const complaints = adminStorage.getComplaints();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Marketplace Operations, Content & Support
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            Sections 11, 17, 21, 22, 23, 24, 25 & 26: Platform categories, customer directory, territory PIN codes, complaints, coupons & CMS banners.
          </p>
        </div>

        {/* Tab Navigator */}
        <div className="flex p-1 bg-gray-100 rounded-2xl overflow-x-auto">
          {[
            { id: 'CATEGORIES', label: 'Categories Matrix', icon: Layers },
            { id: 'CUSTOMERS', label: 'Customer Directory', icon: Users },
            { id: 'LOCATIONS', label: 'PIN & Coverage', icon: MapPin },
            { id: 'COMPLAINTS', label: 'Complaints Desk', icon: LifeBuoy },
            { id: 'REVIEWS', label: 'Reviews Moderation', icon: Star },
            { id: 'PROMOTIONS', label: 'Discount Coupons', icon: Tag },
            { id: 'CMS', label: 'Website CMS', icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = activeType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveType(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isSel ? 'bg-[#14532D] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories Matrix */}
      {activeType === 'CATEGORIES' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Electric 2-Wheelers', count: '14 Sub-segments', items: ['High-Speed City Scooters', 'Low-Speed E-Bikes', 'Cargo Delivery E-Scooters'] },
            { title: 'Electric 3-Wheelers', count: '8 Sub-segments', items: ['L5 Passenger Auto', 'E-Rickshaw Fleet', 'L5 Cargo Box Hauler'] },
            { title: 'Electric Light Commercial (LCV)', count: '6 Sub-segments', items: ['1-Ton Electric Mini-Truck', 'Tipper & Municipal EV', 'Refrigerated Cold Chain Van'] },
            { title: 'Battery & Powertrain', count: '12 Component Categories', items: ['LFP Lithium Battery Packs', 'NMC High-Energy Cells', 'Smart CAN Bus BMS'] },
            { title: 'Motors & Controllers', count: '9 Component Categories', items: ['PMSM Hub Motors', 'Mid-Drive Heavy Motors', 'Regenerative Braking Controllers'] },
            { title: 'Charging Infrastructure', count: '7 Hardware SKUs', items: ['Type-2 Portable EVSE', 'Fast Bharat DC-001', 'Swappable Battery Docks'] },
          ].map((cat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="text-xs font-bold text-gray-900">{cat.title}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800">{cat.count}</span>
              </div>
              <ul className="text-xs text-gray-600 space-y-1.5">
                {cat.items.map((sub, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Customer Directory */}
      {activeType === 'CUSTOMERS' && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-100 text-[11px] font-extrabold text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">City</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {[
                { id: 'CUST-001', name: 'Aarav Sharma', phone: '+91 98234 11220', email: 'aarav.sharma@gmail.com', city: 'New Delhi' },
                { id: 'CUST-002', name: 'Priya Nambiar', phone: '+91 98451 22334', email: 'priya.nambiar@gmail.com', city: 'Bengaluru' },
                { id: 'CUST-003', name: 'Vikram Logistic Hub', phone: '+91 98711 55670', email: 'fleet@vikramlogistics.in', city: 'Bengaluru' },
              ].map((c) => (
                <tr key={c.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono font-bold text-[#14532D]">{c.id}</td>
                  <td className="px-6 py-4 font-bold">{c.name}</td>
                  <td className="px-6 py-4">{c.phone}</td>
                  <td className="px-6 py-4">{c.email}</td>
                  <td className="px-6 py-4">{c.city}</td>
                  <td className="px-6 py-4"><span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800">Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Territory & PIN Codes */}
      {activeType === 'LOCATIONS' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
            <h3 className="font-extrabold text-sm text-gray-900">Delhi-NCR (24 Hubs)</h3>
            <p className="text-xs text-gray-500">110001, 110020, 122001, 201301 - 100% Doorstep Van Fleet live with 48 certified charging points.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
            <h3 className="font-extrabold text-sm text-gray-900">Bengaluru Urban (18 Hubs)</h3>
            <p className="text-xs text-gray-500">560001, 560038, 560100, 560066 - L5 Cargo and passenger autos active with fast swapping.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
            <h3 className="font-extrabold text-sm text-gray-900">Mumbai Metropolitan (14 Hubs)</h3>
            <p className="text-xs text-gray-500">400001, 400050, 400703 - Doorstep EV servicing and genuine OEM spare parts dispatch.</p>
          </div>
        </div>
      )}

      {/* Complaints Desk */}
      {activeType === 'COMPLAINTS' && (
        <div className="space-y-4">
          {complaints.map((cmp) => (
            <div key={cmp.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-mono text-xs font-bold text-rose-700">{cmp.complaintId}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800">{cmp.status}</span>
              </div>
              <h4 className="font-extrabold text-sm text-gray-900">{cmp.category}</h4>
              <p className="text-xs text-gray-600">{cmp.description}</p>
              <p className="text-xs text-gray-400">Raised by: {cmp.customerName} ({cmp.customerPhone}) on {cmp.createdAt}</p>
            </div>
          ))}
        </div>
      )}

      {/* Reviews Moderation */}
      {activeType === 'REVIEWS' && (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-gray-900">Customer Reviews Moderation</h3>
          <p className="text-xs text-gray-500">Review ratings, verify purchase authentication, and moderate customer testimonials.</p>
          <div className="p-4 bg-gray-50 rounded-2xl text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold">Electra Glide Pro - ⭐ 5.0</span>
              <span className="text-emerald-700 font-bold">Approved</span>
            </div>
            <p className="text-gray-600">"Super smooth acceleration and genuine 160km range in real Delhi traffic. Token booking experience was flawless!"</p>
            <p className="text-gray-400 text-[10px]">By Aarav S. (Verified Buyer)</p>
          </div>
        </div>
      )}

      {/* Promotions & Coupons */}
      {activeType === 'PROMOTIONS' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 font-mono">FESTIVE2026</span>
            <h3 className="font-extrabold text-sm text-gray-900">₹5,000 Off on High-Speed Scooters</h3>
            <p className="text-xs text-gray-500">Min. order ₹1,00,000 • Valid till 31 Dec 2026</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 font-mono">SPARE15</span>
            <h3 className="font-extrabold text-sm text-gray-900">15% Off on Chargers & Controllers</h3>
            <p className="text-xs text-gray-500">Applicable on ElectroSpark items • Active</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 font-mono">FREESERVICE</span>
            <h3 className="font-extrabold text-sm text-gray-900">Free 1st Doorstep Van Inspection</h3>
            <p className="text-xs text-gray-500">For new EV buyers in Delhi & Bangalore</p>
          </div>
        </div>
      )}

      {/* Website Content CMS */}
      {activeType === 'CMS' && (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-gray-900">Homepage Banners & Hero Section CMS</h3>
          <p className="text-xs text-gray-500">Manage promotional banners, legal policies, terms, and FAQs without touching source code.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
              <span className="text-xs font-bold text-gray-900">Hero Spotlight Banner</span>
              <p className="text-xs text-gray-500">Title: "India's Premier Certified Multi-Vendor Electric Mobility Hub"</p>
              <span className="text-[10px] font-bold text-emerald-700">Live on Storefront</span>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
              <span className="text-xs font-bold text-gray-900">FAME-II / PM E-DRIVE Subsidy Banner</span>
              <p className="text-xs text-gray-500">Title: "Direct DBT & State EV Credits upto ₹22,000 on L5 Commercial Autos"</p>
              <span className="text-[10px] font-bold text-emerald-700">Live on Storefront</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
