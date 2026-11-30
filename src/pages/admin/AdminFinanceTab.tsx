import React, { useState } from 'react';
import {
  CreditCard,
  Percent,
  Briefcase,
  IndianRupee,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Upload,
  Search,
  X
} from 'lucide-react';
import { PaymentTransaction, SettlementRecord } from '../../types/admin';
import { adminStorage } from '../../services/adminStorageService';
import { useAdminAuth } from '../../context/AdminAuthContext';

interface AdminFinanceTabProps {
  initialSubTab?: string;
  sectionType?: 'PAYMENTS' | 'COMMISSIONS' | 'SETTLEMENTS';
}

export const AdminFinanceTab: React.FC<AdminFinanceTabProps> = ({
  initialSubTab = 'ALL',
  sectionType = 'PAYMENTS',
}) => {
  const { admin } = useAdminAuth();
  const [activeSection, setActiveSection] = useState(sectionType);
  const [payments, setPayments] = useState<PaymentTransaction[]>(() => adminStorage.getPayments());
  const [settlements, setSettlements] = useState<SettlementRecord[]>(() => adminStorage.getSettlements());

  // Modal State for Settlement Payout
  const [payModalSettlement, setPayModalSettlement] = useState<SettlementRecord | null>(null);
  const [transactionRef, setTransactionRef] = useState('');

  const handleDisbursePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payModalSettlement || !transactionRef.trim()) return;

    adminStorage.approveSettlement(
      payModalSettlement.id,
      transactionRef.trim(),
      admin?.name || 'Finance Admin'
    );
    setSettlements(adminStorage.getSettlements());
    setPayModalSettlement(null);
    setTransactionRef('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Financial Ledger, Commissions & Settlements
          </h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            Sections 18, 19 & 20: Track platform gateway transactions, configure category/vendor commission rates, and disburse bank settlements with verified transaction references.
          </p>
        </div>

        <div className="flex p-1 bg-gray-100 rounded-2xl">
          {[
            { id: 'PAYMENTS', label: 'Gateway Ledger', icon: CreditCard },
            { id: 'COMMISSIONS', label: 'Commission Engine', icon: Percent },
            { id: 'SETTLEMENTS', label: 'Vendor Settlements', icon: Briefcase },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSel = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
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

      {/* Gateway Ledger View */}
      {activeSection === 'PAYMENTS' && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-100 text-[11px] font-extrabold text-gray-500 uppercase">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Gross Amount</th>
                <th className="px-6 py-4">Platform Fee</th>
                <th className="px-6 py-4">Net Payable</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {payments.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono font-bold text-[#14532D]">{tx.transactionId}</td>
                  <td className="px-6 py-4 font-bold">{tx.customerName}</td>
                  <td className="px-6 py-4 font-mono font-bold">₹{tx.grossAmount.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 font-mono font-bold text-emerald-700">₹{tx.platformCommission}</td>
                  <td className="px-6 py-4 font-mono font-bold">₹{tx.netPayable.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-50 text-emerald-800">
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Commission Rules View */}
      {activeSection === 'COMMISSIONS' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase">Vehicle Sales</span>
            <h3 className="text-2xl font-black text-[#14532D]">3.5% + GST</h3>
            <p className="text-xs text-gray-500">Applicable to all verified EV scooter, 3W auto and cargo loader dealership sales.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase">Spare Parts Margin</span>
            <h3 className="text-2xl font-black text-[#14532D]">7.0% Flat</h3>
            <p className="text-xs text-gray-500">Applicable on genuine OEM battery packs, smart controllers, chargers and accessories.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase">Doorstep Service Bookings</span>
            <h3 className="text-2xl font-black text-[#14532D]">10.0%</h3>
            <p className="text-xs text-gray-500">Applicable on technician labor, battery diagnostic checks and mobile roadside assistance.</p>
          </div>
        </div>
      )}

      {/* Settlements View */}
      {activeSection === 'SETTLEMENTS' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {settlements.map((set) => (
              <div key={set.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <span className="font-mono text-xs font-bold text-[#14532D]">{set.settlementId}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    set.status === 'PAID' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {set.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-gray-900">{set.vendorName}</h3>
                  <p className="text-xs text-gray-500">{set.bankAccount}</p>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl text-xs">
                  <div>
                    <span className="text-gray-400 block text-[10px]">Payable Net</span>
                    <strong className="text-[#14532D] font-mono font-black text-sm">₹{set.payableAmount.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">Commission Deducted</span>
                    <strong className="text-gray-700 font-mono">₹{set.commissionDeducted.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                {set.status === 'PENDING' ? (
                  <button
                    type="button"
                    onClick={() => setPayModalSettlement(set)}
                    className="w-full py-2.5 bg-[#16A34A] hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-sm transition-all"
                  >
                    ✓ Disburse Settlement Payment →
                  </button>
                ) : (
                  <div className="text-xs font-bold text-emerald-800 bg-emerald-50 p-2 rounded-xl text-center">
                    ✓ Disbursed (Ref: {set.transactionRef})
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Modal for Disbursement */}
          {payModalSettlement && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
              <form
                onSubmit={handleDisbursePayment}
                className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="text-base font-black text-gray-900">Disburse Settlement</h3>
                  <button type="button" onClick={() => setPayModalSettlement(null)}>
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>

                <div className="text-xs space-y-1">
                  <p><strong>Vendor:</strong> {payModalSettlement.vendorName}</p>
                  <p><strong>Amount:</strong> ₹{payModalSettlement.payableAmount.toLocaleString('en-IN')}</p>
                  <p className="text-gray-500">{payModalSettlement.bankAccount}</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Bank UTR / NEFT / IMPS Reference Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. UTR-HDFC-9921004"
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono font-semibold focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayModalSettlement(null)}
                    className="px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#14532D] text-white rounded-xl text-xs font-bold"
                  >
                    Confirm & Record Payment
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
