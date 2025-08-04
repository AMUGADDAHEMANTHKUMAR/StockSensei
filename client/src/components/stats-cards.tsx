import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Clock, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";
import { useScreenSize } from "@/hooks/use-screen-size";

interface StatsCardsProps {
  stats: {
    totalRevenue: string;
    pendingInvoices: number;
    paidThisMonth: string;
    overdueCount: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const { isMobile } = useScreenSize();
  const cards = [
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue}`,
      change: "+12.5% from last month",
      icon: DollarSign,
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
      changeColor: "text-emerald-600",
    },
    {
      title: "Pending Invoices",
      value: stats.pendingInvoices.toString(),
      change: `$${(stats.pendingInvoices * 1000).toFixed(0)} pending`, // Mock calculation
      icon: Clock,
      bgColor: "bg-amber-100",
      iconColor: "text-amber-600",
      changeColor: "text-amber-600",
    },
    {
      title: "Paid This Month",
      value: `$${stats.paidThisMonth}`,
      change: "Payment completed",
      icon: CheckCircle,
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
      changeColor: "text-emerald-600",
    },
    {
      title: "Overdue",
      value: stats.overdueCount.toString(),
      change: `$${(stats.overdueCount * 800).toFixed(0)} overdue`, // Mock calculation
      icon: AlertTriangle,
      bgColor: "bg-red-100",
      iconColor: "text-red-600",
      changeColor: "text-red-600",
    },
  ];

  return (
    <div className={`grid gap-4 mb-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'}`}>
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="shadow-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
            <CardContent className={`${isMobile ? 'p-4' : 'p-6'}`}>
              <div className={`flex items-center ${isMobile ? 'space-x-3' : 'justify-between'}`}>
                <div className="flex-1">
                  <p className={`text-slate-600 dark:text-slate-400 font-medium ${isMobile ? 'text-sm' : 'text-sm'}`}>
                    {card.title}
                  </p>
                  <p className={`font-bold text-slate-900 dark:text-white mt-1 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                    {card.value}
                  </p>
                  <p className={`flex items-center mt-2 ${card.changeColor} ${isMobile ? 'text-xs' : 'text-sm'}`}>
                    <TrendingUp className={`mr-1 ${isMobile ? 'w-3 h-3' : 'w-3 h-3'}`} />
                    <span className={isMobile ? 'truncate' : ''}>{card.change}</span>
                  </p>
                </div>
                <div className={`${card.bgColor} dark:${card.bgColor.replace('100', '900/20')} rounded-lg flex items-center justify-center flex-shrink-0 ${isMobile ? 'w-10 h-10' : 'w-12 h-12'}`}>
                  <Icon className={`${card.iconColor} dark:${card.iconColor.replace('600', '400')} ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
