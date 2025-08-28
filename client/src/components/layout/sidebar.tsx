import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { useRole } from '@/hooks/use-role';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard,
  Receipt,
  Armchair,
  Package,
  Users,
  BarChart3,
  UsersRound,
  Menu,
  Crown,
  Bus,
  User,
  Utensils
} from 'lucide-react';

const navigationItems = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ['Owner', 'Staff', 'Customer']
  },
  {
    name: 'Orders',
    path: '/orders',
    icon: Receipt,
    roles: ['Owner', 'Staff']
  },
  {
    name: 'Tables',
    path: '/tables',
    icon: Armchair,
    roles: ['Owner', 'Staff']
  },
  {
    name: 'Inventory',
    path: '/inventory',
    icon: Package,
    roles: ['Owner']
  },
  {
    name: 'Staff',
    path: '/staff',
    icon: Users,
    roles: ['Owner']
  },
  {
    name: 'Reports',
    path: '/reports',
    icon: BarChart3,
    roles: ['Owner']
  },
  {
    name: 'Customers',
    path: '/customers',
    icon: UsersRound,
    roles: ['Owner', 'Staff']
  }
];

export function Sidebar() {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const { currentUser, switchRole, canAccess } = useRole();

  const toggleSidebar = () => setCollapsed(!collapsed);

  return (
    <aside className={cn(
      "bg-card border-r border-border transition-all duration-300 ease-in-out",
      collapsed ? "w-16" : "w-72"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Utensils className="text-primary-foreground text-sm" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="font-bold text-lg text-foreground">Royal Handi</h1>
              <p className="text-xs text-muted-foreground">Restaurant Management</p>
            </div>
          )}
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="text-primary text-sm" />
              </div>
              <div className="text-sm">
                <p className="font-medium" data-testid="text-username">{currentUser.name}</p>
                <p className="text-muted-foreground text-xs" data-testid="text-role">{currentUser.role}</p>
              </div>
            </div>
          )}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleSidebar}
            data-testid="button-toggle-sidebar"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        <div>
          {navigationItems.map((item) => {
            if (!canAccess(item.roles as any)) return null;
            
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <a className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-accent text-muted-foreground"
                )}
                data-testid={`link-${item.name.toLowerCase()}`}>
                  <item.icon className="w-5 h-5" />
                  {!collapsed && <span>{item.name}</span>}
                </a>
              </Link>
            );
          })}
        </div>

        {!collapsed && (
          <div className="pt-4 border-t border-border">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground font-medium">SWITCH ROLE</p>
              <Button
                variant="ghost"
                className="w-full justify-start space-x-3"
                onClick={() => switchRole('Owner')}
                data-testid="button-role-owner"
              >
                <Crown className="w-5 h-5 text-primary" />
                <span>Owner</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start space-x-3"
                onClick={() => switchRole('Staff')}
                data-testid="button-role-staff"
              >
                <Bus className="w-5 h-5 text-secondary" />
                <span>Staff</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start space-x-3"
                onClick={() => switchRole('Customer')}
                data-testid="button-role-customer"
              >
                <User className="w-5 h-5 text-blue-500" />
                <span>Customer</span>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </aside>
  );
}
