import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit, Download, DollarSign, Calendar } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { useScreenSize } from "@/hooks/use-screen-size";

interface Invoice {
  id: string;
  invoiceNumber: string;
  client: {
    name: string;
    company?: string;
  };
  total: string;
  status: string;
  dueDate: string;
}

interface RecentInvoicesProps {
  invoices: Invoice[];
}

export default function RecentInvoices({ invoices }: RecentInvoicesProps) {
  const { isMobile } = useScreenSize();
  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-emerald-100 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300";
      case "sent":
        return "bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300";
      case "overdue":
        return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300";
      default:
        return "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300";
    }
  };

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  if (isMobile) {
    return (
      <Card className="shadow-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
        <CardHeader className={`border-b border-slate-200 dark:border-slate-700 ${isMobile ? 'p-4' : 'p-6'}`}>
          <div className="flex items-center justify-between">
            <h3 className={`font-semibold text-slate-900 dark:text-white ${isMobile ? 'text-base' : 'text-lg'}`}>
              Recent Invoices
            </h3>
            <Link href="/invoices">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 touch-target">
                View all
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {invoices.length === 0 ? (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">No invoices yet</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
                Create your first invoice to get started
              </p>
            </div>
          ) : (
            <div className="space-y-3 p-4">
              {invoices.slice(0, 5).map((invoice) => (
                <div key={invoice.id} className="mobile-list-item">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 dark:text-white truncate">
                        {invoice.invoiceNumber}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                        {invoice.client.name}
                        {invoice.client.company && (
                          <span className="text-slate-400 dark:text-slate-500"> • {invoice.client.company}</span>
                        )}
                      </p>
                    </div>
                    <Badge className={`${getStatusColor(invoice.status)} text-xs`}>
                      {formatStatus(invoice.status)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        <span className="font-medium">${invoice.total}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{format(new Date(invoice.dueDate), "MMM d")}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="touch-target h-8 w-8 p-0">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="touch-target h-8 w-8 p-0">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="touch-target h-8 w-8 p-0">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-800">
      <CardHeader className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Invoices</h3>
          <Link href="/invoices">
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              View all
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Invoice
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Client
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 px-6 text-center text-slate-500">
                    No invoices found. Create your first invoice to get started.
                  </td>
                </tr>
              ) : (
                invoices.slice(0, 5).map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-slate-50">
                    <td className="py-4 px-6">
                      <div className="font-medium text-slate-900">
                        {invoice.invoiceNumber}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-slate-900">
                        {invoice.client.company || invoice.client.name}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-slate-900">
                        ${invoice.total}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <Badge className={getStatusColor(invoice.status)}>
                        {formatStatus(invoice.status)}
                      </Badge>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {format(new Date(invoice.dueDate), "MMM dd, yyyy")}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
