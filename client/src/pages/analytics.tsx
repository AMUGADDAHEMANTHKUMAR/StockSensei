import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Users, FileText, Calendar } from "lucide-react";
import { format, subMonths, startOfMonth, endOfMonth } from "date-fns";

export default function Analytics() {
  const { data: invoices, isLoading: invoicesLoading } = useQuery({
    queryKey: ["/api/invoices"],
  });

  const { data: clients, isLoading: clientsLoading } = useQuery({
    queryKey: ["/api/clients"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  if (invoicesLoading || clientsLoading || statsLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-200 rounded w-1/4"></div>
          <div className="grid grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Calculate monthly revenue data
  const monthlyData: Array<{month: string; revenue: number; invoices: number}> = [];
  for (let i = 5; i >= 0; i--) {
    const date = subMonths(new Date(), i);
    const monthStart = startOfMonth(date);
    const monthEnd = endOfMonth(date);
    
    const monthlyInvoices = (invoices as any[])?.filter((invoice: any) => {
      const invoiceDate = new Date(invoice.date);
      return invoiceDate >= monthStart && invoiceDate <= monthEnd && invoice.status === 'paid';
    }) || [];
    
    const revenue = monthlyInvoices.reduce((sum: number, invoice: any) => 
      sum + parseFloat(invoice.total), 0);
    
    monthlyData.push({
      month: format(date, 'MMM'),
      revenue: revenue,
      invoices: monthlyInvoices.length
    });
  }

  // Calculate analytics metrics
  const totalInvoices = (invoices as any[])?.length || 0;
  const paidInvoices = (invoices as any[])?.filter((inv: any) => inv.status === 'paid').length || 0;
  const pendingInvoices = (invoices as any[])?.filter((inv: any) => inv.status === 'sent').length || 0;
  const overdueInvoices = (invoices as any[])?.filter((inv: any) => inv.status === 'overdue').length || 0;
  const totalClients = (clients as any[])?.length || 0;
  
  const averageInvoiceValue = totalInvoices > 0 
    ? (invoices as any[]).reduce((sum: number, inv: any) => sum + parseFloat(inv.total), 0) / totalInvoices 
    : 0;

  const conversionRate = totalInvoices > 0 ? (paidInvoices / totalInvoices) * 100 : 0;

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
          <p className="text-slate-600 mt-1">Analyze your business performance and trends</p>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Total Revenue</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    ${(stats as any)?.totalRevenue || "0.00"}
                  </p>
                  <p className="text-sm text-emerald-600 mt-2 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    All time
                  </p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Total Invoices</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalInvoices}</p>
                  <p className="text-sm text-blue-600 mt-2">
                    {paidInvoices} paid, {pendingInvoices} pending
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Total Clients</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalClients}</p>
                  <p className="text-sm text-purple-600 mt-2">Active clients</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Avg Invoice Value</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    ${averageInvoiceValue.toFixed(2)}
                  </p>
                  <p className="text-sm text-orange-600 mt-2">
                    {conversionRate.toFixed(1)}% paid rate
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monthly Revenue Chart */}
          <Card className="shadow-sm border border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Monthly Revenue Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyData.map((month, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-slate-900 w-8">
                        {month.month}
                      </span>
                      <div className="flex-1 bg-slate-200 rounded-full h-2 w-32">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ 
                            width: `${Math.min((month.revenue / (Math.max(...monthlyData.map(m => m.revenue)) || 1)) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-900">
                        ${month.revenue.toFixed(2)}
                      </div>
                      <div className="text-xs text-slate-500">
                        {month.invoices} invoices
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Invoice Status Breakdown */}
          <Card className="shadow-sm border border-slate-200">
            <CardHeader>
              <CardTitle>Invoice Status Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">Paid</span>
                  </div>
                  <div className="text-sm font-medium text-slate-900">
                    {paidInvoices} ({totalInvoices > 0 ? ((paidInvoices / totalInvoices) * 100).toFixed(1) : 0}%)
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">Pending</span>
                  </div>
                  <div className="text-sm font-medium text-slate-900">
                    {pendingInvoices} ({totalInvoices > 0 ? ((pendingInvoices / totalInvoices) * 100).toFixed(1) : 0}%)
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-slate-700">Overdue</span>
                  </div>
                  <div className="text-sm font-medium text-slate-900">
                    {overdueInvoices} ({totalInvoices > 0 ? ((overdueInvoices / totalInvoices) * 100).toFixed(1) : 0}%)
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                    <span className="text-sm text-slate-700">Draft</span>
                  </div>
                  <div className="text-sm font-medium text-slate-900">
                    {totalInvoices - paidInvoices - pendingInvoices - overdueInvoices} invoices
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Clients */}
          <Card className="shadow-sm border border-slate-200">
            <CardHeader>
              <CardTitle>Top Clients by Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(clients as any[])?.slice(0, 5).map((client: any, index: number) => {
                  const clientInvoices = (invoices as any[])?.filter((inv: any) => 
                    inv.clientId === client.id && inv.status === 'paid'
                  ) || [];
                  const clientRevenue = clientInvoices.reduce((sum: number, inv: any) => 
                    sum + parseFloat(inv.total), 0
                  );
                  
                  return (
                    <div key={client.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-primary font-medium text-sm">
                            {(client.company || client.name).slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-900">
                            {client.company || client.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {clientInvoices.length} invoices
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-medium text-slate-900">
                        ${clientRevenue.toFixed(2)}
                      </div>
                    </div>
                  );
                })}
                {(!clients || (clients as any[]).length === 0) && (
                  <div className="text-center py-4 text-slate-500">
                    No clients yet. Add clients to see analytics.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="shadow-sm border border-slate-200">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(invoices as any[])?.slice(0, 5).map((invoice: any) => (
                  <div key={invoice.id} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-slate-900">
                        {invoice.invoiceNumber}
                      </div>
                      <div className="text-xs text-slate-500">
                        {invoice.client.company || invoice.client.name} • {format(new Date(invoice.date), "MMM dd")}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-slate-900">
                        ${invoice.total}
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        invoice.status === 'paid' ? 'bg-emerald-100 text-emerald-800' :
                        invoice.status === 'sent' ? 'bg-amber-100 text-amber-800' :
                        invoice.status === 'overdue' ? 'bg-red-100 text-red-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </div>
                    </div>
                  </div>
                ))}
                {(!invoices || (invoices as any[]).length === 0) && (
                  <div className="text-center py-4 text-slate-500">
                    No invoices yet. Create your first invoice to see activity.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}