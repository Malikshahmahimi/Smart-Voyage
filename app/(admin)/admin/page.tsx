import LoginScreen from '@/components/admin/LoginScreen';
import Sidebar from '@/components/admin/Sidebar';
import Dashboard from '@/components/admin/Dashboard';
import LeadDetailsModal from '@/components/admin/LeadDetailsModal';
import Toast from '@/components/admin/Toast';
import AdminScripts from '@/components/admin/AdminScripts';

/** Admin console (was admin.html). */
export default function AdminPage() {
  return (
    <>
      {/* Soft moving light behind the glass panels */}
      <div className="aurora" aria-hidden="true">
        <i className="a1" />
        <i className="a2" />
        <i className="a3" />
      </div>
      <LoginScreen />
      <Sidebar />
      <Dashboard />
      <LeadDetailsModal />
      <Toast />
      <AdminScripts />
    </>
  );
}
