import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { logout } from '../store/authSlice';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p className="mb-4">Welcome, {user?.name} ({user?.role})</p>
      <p className="mb-4">Tenant: {user?.tenantId}</p>
      <Button onClick={() => dispatch(logout())} variant="outline">Logout</Button>
    </div>
  );
};

export default Dashboard;
