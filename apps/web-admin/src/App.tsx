import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TenantResolver from './components/auth/TenantResolver';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentList from './pages/students/StudentList';
import FinanceDashboard from './pages/finance/Dashboard';
import Calendar from './pages/schedule/Calendar';
import NotFound from './pages/not-found';
import { Toaster } from "@/components/ui/toaster";
import Layout from './components/layout/Layout';

function App() {
  return (
    <Router>
      <TenantResolver>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<StudentList />} />
              <Route path="/finance" element={<FinanceDashboard />} />
              <Route path="/schedule" element={<Calendar />} />
              {/* Add more protected routes here */}
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster />
      </TenantResolver>
    </Router>
  );
}

export default App;
