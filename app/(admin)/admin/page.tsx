import LoginScreen from '@/components/admin/LoginScreen';
import Sidebar from '@/components/admin/Sidebar';
import Dashboard from '@/components/admin/Dashboard';
import LeadDetailsModal from '@/components/admin/LeadDetailsModal';
import Toast from '@/components/admin/Toast';
import AdminScripts from '@/components/admin/AdminScripts';

/** Admin CRM (was admin.html). */
export default function AdminPage() {
  return (
    <>
      <LoginScreen />
      <Sidebar />
      <Dashboard />
      <LeadDetailsModal />
      <Toast />
      <AdminScripts />
    </>
  );
}
