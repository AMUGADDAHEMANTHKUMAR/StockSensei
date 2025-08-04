import { useQuery } from "@tanstack/react-query";
import { Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useScreenSize } from "@/hooks/use-screen-size";
import StatsCards from "@/components/stats-cards";
import RecentInvoices from "@/components/recent-invoices";
import QuickActions from "@/components/quick-actions";

export default function Dashboard() {
  const { isMobile } = useScreenSize();
  
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: invoices, isLoading: invoicesLoading } = useQuery({
    queryKey: ["/api/invoices"],
  });

  const { data: clients, isLoading: clientsLoading } = useQuery({
    queryKey: ["/api/clients"],
  });

  if (statsLoading || invoicesLoading || clientsLoading) {
    return (
      <div className={`${isMobile ? 'mobile-container' : 'p-6'}`}>
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
          <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-4'} gap-6`}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 dark:bg-slate-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <header className={`bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 
        ${isMobile ? 'px-4 py-3' : 'px-6 py-4'}`}>
        <div className={`flex items-center ${isMobile ? 'flex-col space-y-3' : 'justify-between'}`}>
          <div className={isMobile ? 'text-center' : ''}>
            <h2 className={`font-bold text-slate-900 dark:text-white ${isMobile ? 'text-xl' : 'text-2xl'}`}>
              Dashboard
            </h2>
            <p className={`text-slate-600 dark:text-slate-400 mt-1 ${isMobile ? 'text-sm' : ''}`}>
              Welcome back! Here's your invoice overview.
            </p>
          </div>
          <div className={`flex items-center ${isMobile ? 'w-full justify-center space-x-2' : 'space-x-4'}`}>
            <Button variant="ghost" size={isMobile ? "sm" : "icon"} className="relative touch-target">
              <Bell className={`${isMobile ? 'w-4 h-4' : 'w-5 h-5'}`} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </Button>
            <Link href="/create-invoice">
              <Button className={`flex items-center space-x-2 ${isMobile ? 'mobile-btn' : ''}`}>
                <Plus className="w-4 h-4" />
                <span>{isMobile ? 'New' : 'New Invoice'}</span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <div className={`flex-1 overflow-auto ${isMobile ? 'mobile-container' : 'p-6'}`}>
        {/* Stats Cards */}
        <StatsCards stats={stats || { totalRevenue: "0", pendingInvoices: 0, paidThisMonth: "0", overdueCount: 0 }} />

        {/* Recent Invoices & Quick Actions */}
        <div className={`grid gap-8 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'}`}>
          {/* Recent Invoices */}
          <div className={isMobile ? '' : 'lg:col-span-2'}>
            <RecentInvoices invoices={invoices || []} />
          </div>

          {/* Quick Actions */}
          <div>
            <QuickActions recentClients={clients || []} />
          </div>
        </div>
      </div>
    </div>
  );
}
