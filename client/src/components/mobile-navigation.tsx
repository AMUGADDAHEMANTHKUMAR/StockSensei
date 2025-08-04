import { Link, useLocation } from "wouter";
import { X, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  FileText, 
  Users, 
  Plus, 
  BarChart3, 
  Settings, 
  User,
  LogOut 
} from "lucide-react";
import { useAuth, useLogout } from "@/lib/auth";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { path: "/", icon: Home, text: "Dashboard" },
  { path: "/invoices", icon: FileText, text: "Invoices" },
  { path: "/clients", icon: Users, text: "Clients" },
  { path: "/create-invoice", icon: Plus, text: "Create Invoice" },
  { path: "/analytics", icon: BarChart3, text: "Analytics" },
  { path: "/settings", icon: Settings, text: "Settings" },
  { path: "/profile", icon: User, text: "Profile" },
];

export default function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const [location] = useLocation();
  const { user } = useAuth();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Mobile Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-80 bg-white dark:bg-slate-900 z-50 
        transform transition-transform duration-300 ease-in-out lg:hidden
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        shadow-xl border-r border-slate-200 dark:border-slate-700
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            FreelanceFlow
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* User Info */}
        {user && (
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  {user.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Freelancer
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <div
                  onClick={onClose}
                  className={`
                    flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium
                    transition-colors duration-200 min-h-[44px] touch-manipulation
                    ${isActive 
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }
                  `}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="truncate">{item.text}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-700">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[44px]"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </div>
    </>
  );
}