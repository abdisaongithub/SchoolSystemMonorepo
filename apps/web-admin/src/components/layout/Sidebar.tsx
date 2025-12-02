import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { setTenant } from '../../store/authSlice';
import {
  Users,
  DollarSign,
  Calendar,
  LayoutDashboard,
  Settings,
  LogOut,
  School,
  Bus,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Sidebar = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();
  const dispatch = useDispatch();

  const handleTenantChange = (value: string) => {
    dispatch(setTenant(value));
    // Ideally, update URL param here as well, but Redux state is enough for this mockup
    const url = new URL(window.location.href);
    url.searchParams.set('tenant', value);
    window.history.pushState({}, '', url);
  };

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      href: '/',
      roles: ['SUPER_ADMIN', 'ADMIN', 'TEACHER', 'REGISTRAR', 'FINANCE', 'NURSE']
    },
    {
      icon: Users,
      label: 'Students',
      href: '/students',
      roles: ['SUPER_ADMIN', 'ADMIN', 'REGISTRAR', 'TEACHER']
    },
    {
      icon: DollarSign,
      label: 'Finance',
      href: '/finance',
      roles: ['SUPER_ADMIN', 'ADMIN', 'FINANCE']
    },
    {
      icon: Calendar,
      label: 'Schedule',
      href: '/schedule',
      roles: ['SUPER_ADMIN', 'ADMIN', 'TEACHER', 'REGISTRAR']
    },
    {
      icon: Bus,
      label: 'Transport',
      href: '/transport',
      roles: ['SUPER_ADMIN', 'ADMIN']
    },
    {
      icon: Settings,
      label: 'Settings',
      href: '/settings',
      roles: ['SUPER_ADMIN', 'ADMIN']
    }
  ];

  const filteredItems = menuItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <div className="h-screen w-64 bg-card border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-primary-foreground">
            <School className="h-5 w-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">EduManage</span>
        </div>

        <Select onValueChange={handleTenantChange} defaultValue={user?.tenantId || "springfield"}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select School" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="springfield">Springfield High</SelectItem>
            <SelectItem value="riverside">Riverside Academy</SelectItem>
            <SelectItem value="oakridge">Oakridge Elementary</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 py-4">
        <nav className="space-y-1 px-2">
          {filteredItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
