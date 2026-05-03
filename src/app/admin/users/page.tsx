import { getAllProfiles } from './actions';
import UserManagement from '@/components/admin/UserManagement';
import SalesPortal from '@/components/sales/SalesPortal';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminUsersPage() {
  const initialUsers = await getAllProfiles();
  
  return (
    <SalesPortal initialView="admin">
      <UserManagement initialUsers={initialUsers} />
    </SalesPortal>
  );
}
