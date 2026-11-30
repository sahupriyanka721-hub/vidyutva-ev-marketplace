import React, { useState } from 'react';
import {
  Menu,
  Search,
  Bell,
  Shield,
  ChevronDown,
  User,
  LogOut,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { AdminRole } from '../../types/admin';
import { adminStorage, ROLE_PERMISSIONS } from '../../services/adminStorageService';

interface AdminHeaderProps {
  onToggleMobile: () => void;
  activeTabLabel: string;
  activeSubTabLabel?: string;
  onRefreshData: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  onToggleMobile,
  activeTabLabel,
  activeSubTabLabel,
  onRefreshData,
}) => {
  const { admin, switchRole, logout } = useAdminAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const stats = adminStorage.getDashboardStats();

  const roles: AdminRole[] = [
    'SUPER_ADMIN',
    'OPERATIONS_ADMIN',
    'VENDOR_MANAGEMENT_ADMIN',
    'PRODUCT_APPROVAL_ADMIN',
    'SERVICE_MANAGEMENT_ADMIN',
    'CUSTOMER_SUPPORT_ADMIN',
    'FINANCE_ADMIN',
    'CONTENT_MANAGEMENT_ADMIN'
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    onRefreshData();
    setTimeout(() => setRefreshing(false), 400);
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200/80 px-4 sm:px-6 flex items-center justify-between shadow-xs">
      {/* Left: Mobile Toggle & Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobile}
          className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span className="font-extrabold uppercase text-[#14532D]">Admin</span>
            <span>/</span>
            <span className="font-bold text-gray-700">{activeTabLabel}</span>
            {activeSubTabLabel && (
              <>
                <span>/</span>
                <span className="text-emerald-700 font-extrabold">{activeSubTabLabel}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Middle: Live Search */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search request ID, vehicle model, vendor, or PIN code..."
            className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Right: Actions, Role Selector & Profile */}
      <div className="flex items-center gap-2.5">
        {/* Refresh Data Button */}
        <button
          type="button"
          onClick={handleRefresh}
          className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          title="Sync Data"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-[#16A34A]' : ''}`} />
        </button>

        {/* Live Role Selector (RBAC) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowRoleMenu(!showRoleMenu);
              setShowProfileMenu(false);
            }}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100 text-[#14532D] text-xs font-bold transition-all shadow-xs"
          >
            <Shield className="w-3.5 h-3.5 text-[#16A34A]" />
            <span className="truncate max-w-[130px]">{admin.roleTitle}</span>
            <ChevronDown className="w-3 h-3 text-emerald-700" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-gray-100 mb-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Switch Admin Role (RBAC)
                </p>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-1">
                {roles.map((r) => {
                  const roleData = ROLE_PERMISSIONS[r];
                  const isCurrent = admin.role === r;

                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        switchRole(r);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-all ${
                        isCurrent
                          ? 'bg-[#14532D] text-white font-bold'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="truncate">{roleData.title}</span>
                      {isCurrent && <CheckCircle2 className="w-3.5 h-3.5 text-[#B7F34A]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            className="relative p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {stats.unassignedRequests > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white" />
            )}
          </button>
        </div>

        {/* Profile Avatar & Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowRoleMenu(false);
            }}
            className="flex items-center gap-2 p-1 pl-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#14532D] text-white flex items-center justify-center font-bold text-xs ring-2 ring-emerald-200">
              {admin.name.charAt(0)}
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50">
              <div className="p-3 border-b border-gray-100">
                <p className="text-xs font-bold text-gray-900">{admin.name}</p>
                <p className="text-[11px] text-gray-500">{admin.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-[#14532D]">
                  {admin.roleTitle}
                </span>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
