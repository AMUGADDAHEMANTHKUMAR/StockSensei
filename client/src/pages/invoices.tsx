import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Eye, Edit, Download, Trash2, DollarSign, Calendar, User } from "lucide-react";
import { Link } from "wouter";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { generateInvoicePDF } from "@/lib/pdf";
import { useAuth } from "@/lib/auth";
import { useScreenSize } from "@/hooks/use-screen-size";

export default function Invoices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { user } = useAuth();
  const { toast } = useToast();
  const { isMobile } = useScreenSize();

  const { data: invoices, isLoading } = useQuery({
    queryKey: ["/api/invoices"],
  });

  const deleteInvoiceMutation = useMutation({
    mutationFn: async (invoiceId: string) => {
      await apiRequest("DELETE", `/api/invoices/${invoiceId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/invoices"] });
      toast({
        title: "Invoice deleted",
        description: "The invoice has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete invoice.",
        variant: "destructive",
      });
    },
  });

  const updateInvoiceStatusMutation = useMutation({
    mutationFn: async ({ invoiceId, status }: { invoiceId: string; status: string }) => {
      await apiRequest("PUT", `/api/invoices/${invoiceId}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/invoices"] });
      toast({
        title: "Invoice updated",
        description: "The invoice status has been updated.",
      });
    },
  });

  const filteredInvoices = invoices?.filter((invoice: any) => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (invoice.client.company && invoice.client.company.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  }) || [];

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

  const handleDownloadPDF = (invoice: any) => {
    generateInvoicePDF(
      {
        invoiceNumber: invoice.invoiceNumber,
        date: invoice.date,
        dueDate: invoice.dueDate,
        client: invoice.client,
        lineItems: invoice.lineItems,
        subtotal: invoice.subtotal,
        taxRate: invoice.taxRate,
        taxAmount: invoice.taxAmount,
        total: invoice.total,
        notes: invoice.notes,
      },
      {
        name: user?.name || "User",
        company: user?.company,
      }
    );
  };

  const handleDeleteInvoice = (invoiceId: string) => {
    if (confirm("Are you sure you want to delete this invoice?")) {
      deleteInvoiceMutation.mutate(invoiceId);
    }
  };

  const handleMarkAsPaid = (invoiceId: string) => {
    updateInvoiceStatusMutation.mutate({ invoiceId, status: "paid" });
  };

  if (isLoading) {
    return (
      <div className={`${isMobile ? 'mobile-container' : 'p-6'}`}>
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded"></div>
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
              Invoices
            </h2>
            <p className={`text-slate-600 dark:text-slate-400 mt-1 ${isMobile ? 'text-sm' : ''}`}>
              Manage and track your invoices
            </p>
          </div>
          <Link href="/create-invoice">
            <Button className={`flex items-center space-x-2 ${isMobile ? 'mobile-btn w-full' : ''}`}>
              <Plus className="w-4 h-4" />
              <span>New Invoice</span>
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className={`flex-1 overflow-auto ${isMobile ? 'mobile-container' : 'p-6'}`}>
        {/* Filters */}
        <div className={`flex gap-4 mb-6 ${isMobile ? 'flex-col' : 'flex-col sm:flex-row'}`}>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              placeholder="Search invoices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`pl-10 ${isMobile ? 'mobile-input' : ''}`}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className={`${isMobile ? 'w-full mobile-input' : 'w-full sm:w-48'}`}>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Invoices Table */}
        <Card className="shadow-sm border border-slate-200">
          <CardHeader className="p-6 border-b border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900">
              All Invoices ({filteredInvoices.length})
            </h3>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Invoice
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredInvoices.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 px-6 text-center">
                        <div className="text-slate-500">
                          {searchTerm || statusFilter !== "all" ? (
                            <>No invoices match your filters.</>
                          ) : (
                            <>
                              No invoices yet.{" "}
                              <Link href="/create-invoice" className="text-primary hover:underline">
                                Create your first invoice
                              </Link>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredInvoices.map((invoice: any) => (
                      <tr key={invoice.id} className="hover:bg-slate-50">
                        <td className="py-4 px-6">
                          <div className="font-medium text-slate-900">
                            {invoice.invoiceNumber}
                          </div>
                          <div className="text-sm text-slate-500">
                            {format(new Date(invoice.date), "MMM dd, yyyy")}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="text-slate-900">
                            {invoice.client.company || invoice.client.name}
                          </div>
                          <div className="text-sm text-slate-500">
                            {invoice.client.email}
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
                            <Button variant="ghost" size="sm" title="View Invoice">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" title="Edit Invoice">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              title="Download PDF"
                              onClick={() => handleDownloadPDF(invoice)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            {invoice.status !== "paid" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                title="Mark as Paid"
                                onClick={() => handleMarkAsPaid(invoice.id)}
                                disabled={updateInvoiceStatusMutation.isPending}
                                className="text-emerald-600 hover:text-emerald-700"
                              >
                                ✓
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              title="Delete Invoice"
                              onClick={() => handleDeleteInvoice(invoice.id)}
                              disabled={deleteInvoiceMutation.isPending}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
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
      </div>
    </div>
  );
}
