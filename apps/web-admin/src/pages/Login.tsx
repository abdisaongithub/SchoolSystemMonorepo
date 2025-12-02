import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    // Mock login
    dispatch(login({ name: 'Test User', role: 'SUPER_ADMIN', tenantId: 'default' }));
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-[350px]">
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={handleLogin} className="w-full">Sign In as Admin</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
