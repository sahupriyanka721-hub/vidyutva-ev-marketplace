import React, { useState } from 'react';
import {
  ShoppingCart,
  PackageCheck,
  Gauge,
  FileText,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Phone,
  Truck,
  IndianRupee,
  Search
} from 'lucide-react';
import { adminStorage } from '../../services/adminStorageService';

interface AdminOrdersBookingsTabProps {
  initialSubTab?: string;
  moduleType?: 'VEHICLE_ORDERS' | 'PARTS_ORDERS' | 'TEST_DRIVES' | 'QUOTATIONS' | 'SERVICE_BOOKINGS';
}

export const AdminOrdersBookingsTab: React.FC<AdminOrdersBookingsTabProps> = ({
  initialSubTab = 'ALL',
  moduleType = 'VEHICLE_ORDERS',
}) => {
  const [activeModule, setActiveModule] = useState(moduleType);
  const [search, setSearch] = useState('');

  const vOrders = adminStorage.getVehicleOrders();
  const pOrders = adminStorage.getPartsOrders();
  const testDrives = adminStorage.getTestDrives();
  const quotations = adminStorage.getQuotations();
  const serviceBookings = adminStorage.getServiceBookings();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Orders, Quotations & Bookings Operations
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            Sections 12, 13, 14, 15 & 16: Track vehicle token bookings, spare parts shipments, dealership test drives, quotations and doorstep service bookings.
          </p>
        </div>

        {/* Module Switcher Tabs */}
        <div className="flex p-1 bg-gray-100 rounded-2xl overflow-x-auto">
          {[
            { id: 'VEHICLE_ORDERS', label: 'Vehicle Orders', icon: ShoppingCart },
            { id: 'PARTS_ORDERS', label: 'Parts Orders', icon: PackageCheck },
            { id: 'TEST_DRIVES', label: 'Test Drives', icon: Gauge },
            { id: 'QUOTATIONS', label: 'Quotations', icon: FileText },
            { id: 'SERVICE_BOOKINGS', label: 'Services', icon: CalendarCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveModule(tab.id as any)}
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

      {/* Vehicle Orders View */}
      {activeModule === 'VEHICLE_ORDERS' && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-100 text-[11px] font-extrabold text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Vehicle Model</th>
                <th className="px-6 py-4">Assigned Dealer</th>
                <th className="px-6 py-4">Token Paid</th>
                <th className="px-6 py-4">Total Price</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {vOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono font-bold text-[#14532D]">{ord.orderNumber}</td>
                  <td className="px-6 py-4 font-bold">{ord.customerName} ({ord.customerPhone})</td>
                  <td className="px-6 py-4">{ord.vehicleModel}</td>
                  <td className="px-6 py-4">{ord.vendorName}</td>
                  <td className="px-6 py-4 font-mono font-bold text-emerald-700">₹{ord.bookingAmount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 font-mono font-bold">₹{ord.totalAmount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-50 text-emerald-800">
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Parts Orders View */}
      {activeModule === 'PARTS_ORDERS' && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-100 text-[11px] font-extrabold text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Part Ordered</th>
                <th className="px-6 py-4">Supplier</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {pOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono font-bold text-[#14532D]">{ord.orderNumber}</td>
                  <td className="px-6 py-4 font-bold">{ord.customerName}</td>
                  <td className="px-6 py-4">{ord.partName}</td>
                  <td className="px-6 py-4">{ord.supplierName}</td>
                  <td className="px-6 py-4">{ord.quantity}</td>
                  <td className="px-6 py-4 font-mono font-bold text-emerald-700">₹{ord.totalAmount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-50 text-emerald-800">
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Test Drives View */}
      {activeModule === 'TEST_DRIVES' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testDrives.map((td) => (
            <div key={td.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-mono text-xs font-bold text-[#14532D]">{td.requestId}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800">{td.status}</span>
              </div>
              <h3 className="font-extrabold text-sm text-gray-900">{td.vehicleModel}</h3>
              <p className="text-xs text-gray-600">👤 {td.customerName} ({td.customerPhone})</p>
              <p className="text-xs text-gray-600">🏢 Assigned Dealer: {td.dealerName}</p>
              <p className="text-xs text-emerald-800 font-semibold">🗓️ Scheduled: {td.scheduledDate}</p>
            </div>
          ))}
        </div>
      )}

      {/* Quotations View */}
      {activeModule === 'QUOTATIONS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quotations.map((qt) => (
            <div key={qt.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-mono text-xs font-bold text-[#14532D]">{qt.quoteId}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800">{qt.status}</span>
              </div>
              <h3 className="font-extrabold text-sm text-gray-900">{qt.vehicleModel}</h3>
              <p className="text-xs text-gray-600">👤 Client: {qt.customerName}</p>
              <p className="text-xs text-gray-600 font-mono font-bold text-[#14532D]">
                Quoted Price: ₹{qt.quotedPrice.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-gray-400">Valid Until: {qt.validUntil}</p>
            </div>
          ))}
        </div>
      )}

      {/* Service Bookings View */}
      {activeModule === 'SERVICE_BOOKINGS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {serviceBookings.map((srv) => (
            <div key={srv.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span className="font-mono text-xs font-bold text-[#14532D]">{srv.bookingId}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800">{srv.status}</span>
              </div>
              <h3 className="font-extrabold text-sm text-gray-900">{srv.serviceType}</h3>
              <p className="text-xs text-gray-600">👤 Customer: {srv.customerName} ({srv.customerPhone})</p>
              <p className="text-xs text-gray-600">🚐 Mobile Van / Partner: {srv.partnerName}</p>
              <p className="text-xs text-emerald-800 font-semibold">🗓️ Time Slot: {srv.timeSlot}</p>
              <p className="text-xs font-mono font-bold text-gray-700">Estimate: ₹{srv.estimateAmount}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
