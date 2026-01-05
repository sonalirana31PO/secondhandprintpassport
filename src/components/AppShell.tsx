import type { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Factory,
  LayoutDashboard,
  Package,
  MessageSquare,
  Settings,
  LogOut,
  Bell,
  Search,
  ChevronDown,
  Check,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/App';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface NavItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  sellerOnly?: boolean;
  badge?: number;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/machines', label: 'Machines', icon: Package },
  { path: '/inquiries', label: 'Inquiries', icon: MessageSquare, badge: 2 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

interface AppShellProps {
  children: ReactNode;
  onLogout: () => void;
}

export function AppShell({ children, onLogout }: AppShellProps) {
  const { userRole, setUserRole } = useApp();
  const location = useLocation();

  const filteredNavItems = navItems.filter((item) => {
    if (item.sellerOnly && userRole !== 'seller') return false;
    return true;
  });

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.startsWith('/machines/') && path !== '/machines/new') {
      return 'Machine Passport';
    }
    const item = navItems.find((n) => path.startsWith(n.path));
    return item?.label || 'Germach';
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 flex h-full w-64 flex-col border-r border-slate-200 bg-white">
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-100 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-600">
            <Factory className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900">Germach</span>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Machine Passport</p>
          </div>
        </div>

        {/* Quick Search */}
        <div className="border-b border-slate-100 p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search machines..."
              className="h-9 bg-slate-50 pl-9 text-sm"
            />
          </div>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1">
            {filteredNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0 transition-transform group-hover:scale-110',
                        isActive ? 'text-white' : 'text-slate-400'
                      )}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && item.badge > 0 && (
                    <Badge
                      variant={isActive ? 'secondary' : 'default'}
                      className={cn(
                        'h-5 min-w-5 justify-center px-1.5 text-xs',
                        isActive
                          ? 'bg-white/20 text-white hover:bg-white/30'
                          : 'bg-blue-100 text-blue-700'
                      )}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Seller Quick Action */}
          {userRole === 'seller' && (
            <div className="mt-6">
              <NavLink to="/machines/new">
                <Button className="w-full gap-2 bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4" />
                  Add Machine
                </Button>
              </NavLink>
            </div>
          )}
        </ScrollArea>

        {/* Pro Banner */}
        <div className="mx-3 mb-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20">
              <Factory className="h-4 w-4 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Premium Features</p>
              <p className="text-xs text-slate-400">Unlock full access</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="w-full bg-white/10 text-white hover:bg-white/20"
          >
            Upgrade Now
          </Button>
        </div>

        {/* User Section */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 border-t border-slate-100 p-4 text-left transition-colors hover:bg-slate-50">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-blue-100 text-blue-700">
                  {userRole === 'seller' ? 'HM' : 'RS'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-sm font-medium text-slate-900">
                  {userRole === 'seller' ? 'Hans Mueller' : 'Rajesh Sharma'}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {userRole === 'seller' ? 'Seller Account' : 'Buyer Account'}
                </p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => setUserRole('seller')}
              className="gap-2"
            >
              <Factory className="h-4 w-4" />
              Seller
              {userRole === 'seller' && <Check className="ml-auto h-4 w-4" />}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setUserRole('buyer')}
              className="gap-2"
            >
              <Package className="h-4 w-4" />
              Buyer
              {userRole === 'buyer' && <Check className="ml-auto h-4 w-4" />}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="gap-2 text-red-600">
              <LogOut className="h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-slate-900">{getPageTitle()}</h1>
            <Badge variant="outline" className="text-xs">
              {userRole === 'seller' ? 'Seller' : 'Buyer'}
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-slate-500" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
    </div>
  );
}
