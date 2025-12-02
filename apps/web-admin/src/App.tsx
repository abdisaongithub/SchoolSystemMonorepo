import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TenantResolver from './components/auth/TenantResolver';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/not-found';
import { Toaster } from "@/components/ui/toaster";

function App() {
  return (
    <Router>
      <TenantResolver>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            {/* Add more protected routes here */}
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster />
      </TenantResolver>
    </Router>
  );
}

export default App;
