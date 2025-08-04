import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, UserPlus, TrendingUp } from "lucide-react";
import { Link } from "wouter";

interface Client {
  id: string;
  name: string;
  email: string;
  company?: string;
}

interface QuickActionsProps {
  recentClients: Client[];
}

export default function QuickActions({ recentClients }: QuickActionsProps) {
  const quickActions = [
    {
      title: "Create Invoice",
      description: "Generate a new invoice",
      icon: Plus,
      href: "/create-invoice",
      bgColor: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      title: "Add Client",
      description: "Add new client info",
      icon: UserPlus,
      href: "/clients",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "View Reports",
      description: "Analyze your earnings",
      icon: TrendingUp,
      href: "/analytics",
      bgColor: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions Card */}
      <Card className="shadow-sm border border-slate-200">
        <CardHeader className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <div className="space-y-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} href={action.href}>
                  <Button
                    variant="outline"
                    className="w-full h-auto p-3 justify-start hover:border-primary/30 hover:bg-primary/5"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 ${action.bgColor} rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${action.iconColor}`} />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-slate-900">{action.title}</p>
                        <p className="text-sm text-slate-500">{action.description}</p>
                      </div>
                    </div>
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Clients */}
      <Card className="shadow-sm border border-slate-200">
        <CardHeader className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Recent Clients</h3>
            <Link href="/clients">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                View all
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <div className="space-y-3">
            {recentClients.length === 0 ? (
              <div className="text-center py-4 text-slate-500">
                No clients yet. Add your first client to get started.
              </div>
            ) : (
              recentClients.slice(0, 3).map((client) => (
                <div
                  key={client.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50"
                >
                  <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                    <span className="text-slate-600 font-medium text-sm">
                      {getInitials(client.name)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {client.company || client.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{client.email}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
