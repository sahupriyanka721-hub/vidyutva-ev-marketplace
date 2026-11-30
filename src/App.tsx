import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';
import { AdminSidebar, ADMIN_MENU_ITEMS } from './components/admin/AdminSidebar';
import { AdminHeader } from './components/admin/AdminHeader';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOverviewTab } from './pages/admin/AdminOverviewTab';
import { AdminRequestsTab } from './pages/admin/AdminRequestsTab';
import { AdminProductApprovalsTab } from './pages/admin/AdminProductApprovalsTab';
import { AdminVendorsTab } from './pages/admin/AdminVendorsTab';
import { AdminOrdersBookingsTab } from './pages/admin/AdminOrdersBookingsTab';
import { AdminFinanceTab } from './pages/admin/AdminFinanceTab';
import { AdminOperationsTab } from './pages/admin/AdminOperationsTab';

const AdminPortal: React.FC = () => {
  const { isAuthenticated } = useAdminAuth();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [activeSubTab, setActiveSubTab] = useState<string>('OVERVIEW');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  if (!isAuthenticated) {
    return <AdminLoginPage onLoginSuccess={() => window.location.reload()} />;
  }

  const currentMenuItem = ADMIN_MENU_ITEMS.find((item) => item.id === activeTab);
  const activeTabLabel = currentMenuItem?.title || 'Dashboard Hub';
  const currentSubMenuItem = currentMenuItem?.subMenus?.find((s) => s.id === activeSubTab);
  const activeSubTabLabel = currentSubMenuItem?.label;

  const handleSelectTab = (tabId: string, subTabId?: string) => {
    setActiveTab(tabId);
    if (subTabId) {
      setActiveSubTab(subTabId);
    } else {
      setActiveSubTab('ALL');
    }
  };

  const handleRefresh = () => {
    setRefreshKey((k) => k + 1);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminOverviewTab onNavigateTab={handleSelectTab} key={`dash-${refreshKey}`} />;

      case 'requests':
      case 'assignments':
        return <AdminRequestsTab initialSubTab={activeSubTab} key={`req-${refreshKey}`} />;

      case 'vehicle-approvals':
        return (
          <AdminProductApprovalsTab
            initialType="VEHICLES"
            initialStatus={activeSubTab}
            key={`veh-app-${refreshKey}`}
          />
        );

      case 'parts-approvals':
        return (
          <AdminProductApprovalsTab
            initialType="SPARE_PARTS"
            initialStatus={activeSubTab}
            key={`parts-app-${refreshKey}`}
          />
        );

      case 'vehicle-vendors':
        return <AdminVendorsTab initialType="VEHICLE_VENDOR" key={`vnd-veh-${refreshKey}`} />;

      case 'parts-vendors':
        return <AdminVendorsTab initialType="SPARE_PARTS_VENDOR" key={`vnd-parts-${refreshKey}`} />;

      case 'service-partners':
        return <AdminVendorsTab initialType="SERVICE_PARTNER" key={`vnd-serv-${refreshKey}`} />;

      case 'quotations':
        return (
          <AdminOrdersBookingsTab
            moduleType="QUOTATIONS"
            initialSubTab={activeSubTab}
            key={`quotes-${refreshKey}`}
          />
        );

      case 'test-drives':
        return (
          <AdminOrdersBookingsTab
            moduleType="TEST_DRIVES"
            initialSubTab={activeSubTab}
            key={`td-${refreshKey}`}
          />
        );

      case 'vehicle-orders':
        return (
          <AdminOrdersBookingsTab
            moduleType="VEHICLE_ORDERS"
            initialSubTab={activeSubTab}
            key={`v-orders-${refreshKey}`}
          />
        );

      case 'parts-orders':
        return (
          <AdminOrdersBookingsTab
            moduleType="PARTS_ORDERS"
            initialSubTab={activeSubTab}
            key={`p-orders-${refreshKey}`}
          />
        );

      case 'service-bookings':
        return (
          <AdminOrdersBookingsTab
            moduleType="SERVICE_BOOKINGS"
            initialSubTab={activeSubTab}
            key={`s-bookings-${refreshKey}`}
          />
        );

      case 'payments':
        return (
          <AdminFinanceTab
            sectionType="PAYMENTS"
            initialSubTab={activeSubTab}
            key={`fin-pay-${refreshKey}`}
          />
        );

      case 'commissions':
        return (
          <AdminFinanceTab
            sectionType="COMMISSIONS"
            initialSubTab={activeSubTab}
            key={`fin-comm-${refreshKey}`}
          />
        );

      case 'settlements':
        return (
          <AdminFinanceTab
            sectionType="SETTLEMENTS"
            initialSubTab={activeSubTab}
            key={`fin-settle-${refreshKey}`}
          />
        );

      case 'categories':
        return (
          <AdminOperationsTab
            operationType="CATEGORIES"
            initialSubTab={activeSubTab}
            key={`ops-cat-${refreshKey}`}
          />
        );

      case 'customers':
        return (
          <AdminOperationsTab
            operationType="CUSTOMERS"
            initialSubTab={activeSubTab}
            key={`ops-cust-${refreshKey}`}
          />
        );

      case 'locations':
        return (
          <AdminOperationsTab
            operationType="LOCATIONS"
            initialSubTab={activeSubTab}
            key={`ops-loc-${refreshKey}`}
          />
        );

      case 'complaints':
        return (
          <AdminOperationsTab
            operationType="COMPLAINTS"
            initialSubTab={activeSubTab}
            key={`ops-comp-${refreshKey}`}
          />
        );

      case 'reviews':
        return (
          <AdminOperationsTab
            operationType="REVIEWS"
            initialSubTab={activeSubTab}
            key={`ops-rev-${refreshKey}`}
          />
        );

      case 'promotions':
        return (
          <AdminOperationsTab
            operationType="PROMOTIONS"
            initialSubTab={activeSubTab}
            key={`ops-prom-${refreshKey}`}
          />
        );

      case 'cms':
        return (
          <AdminOperationsTab
            operationType="CMS"
            initialSubTab={activeSubTab}
            key={`ops-cms-${refreshKey}`}
          />
        );

      case 'notifications':
        return (
          <AdminOperationsTab
            operationType="NOTIFICATIONS"
            initialSubTab={activeSubTab}
            key={`ops-notif-${refreshKey}`}
          />
        );

      default:
        return (
          <AdminOverviewTab onNavigateTab={handleSelectTab} key={`fallback-${refreshKey}`} />
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAF8] text-[#17211B] overflow-hidden antialiased font-sans">
      {/* Collapsible 28-Module Dropdown Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        activeSubTab={activeSubTab}
        onSelectTab={handleSelectTab}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Dynamic Header */}
        <AdminHeader
          onToggleMobile={() => setMobileOpen(!mobileOpen)}
          activeTabLabel={activeTabLabel}
          activeSubTabLabel={activeSubTabLabel}
          onRefreshData={handleRefresh}
        />

        {/* Scrollable Work Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AdminPortal />
      </AdminAuthProvider>
    </BrowserRouter>
  );
};

export default App;
