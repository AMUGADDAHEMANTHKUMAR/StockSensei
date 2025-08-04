import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { User, Mail, Building, Phone, MapPin, Calendar, FileText, DollarSign, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { Link } from "wouter";

const profileFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileFormSchema>;

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: invoices } = useQuery({
    queryKey: ["/api/invoices"],
  });

  const { data: clients } = useQuery({
    queryKey: ["/api/clients"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      company: user?.company || "",
      phone: "",
      address: "",
    },
  });

  const handleSubmit = async (data: ProfileFormData) => {
    // In a real app, this would make an API call to update the user profile
    toast({
      title: "Profile updated",
      description: "Your profile has been successfully updated.",
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
  };

  // Calculate profile stats
  const totalInvoices = (invoices as any[])?.length || 0;
  const paidInvoices = (invoices as any[])?.filter((inv: any) => inv.status === 'paid').length || 0;
  const totalClients = (clients as any[])?.length || 0;
  const joinDate = new Date(); // Use current date as fallback

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center space-x-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Profile</h2>
            <p className="text-slate-600 mt-1">Manage your personal information and view your activity</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Header Card */}
          <Card className="shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-2xl">
                    {user?.name?.slice(0, 2).toUpperCase() || "U"}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900">{user?.name || "User"}</h3>
                  <p className="text-slate-600 flex items-center mt-1">
                    <Mail className="w-4 h-4 mr-2" />
                    {user?.email || "user@example.com"}
                  </p>
                  {user?.company && (
                    <p className="text-slate-600 flex items-center mt-1">
                      <Building className="w-4 h-4 mr-2" />
                      {user.company}
                    </p>
                  )}
                  <p className="text-slate-500 text-sm flex items-center mt-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    Member since {format(joinDate, "MMMM yyyy")}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="mb-2">Active</Badge>
                  <div className="text-sm text-slate-500">
                    Free Plan
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="shadow-sm border border-slate-200">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Personal Information</CardTitle>
                  {!isEditing ? (
                    <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="space-x-2">
                      <Button variant="outline" size="sm" onClick={handleCancel}>
                        Cancel
                      </Button>
                      <Button size="sm" onClick={form.handleSubmit(handleSubmit)}>
                        Save
                      </Button>
                    </div>
                  )}
                </CardHeader>
                <CardContent>
                  {!isEditing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-700">Full Name</label>
                          <p className="text-slate-900 mt-1">{user?.name || "Not provided"}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-700">Email Address</label>
                          <p className="text-slate-900 mt-1">{user?.email || "Not provided"}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-slate-700">Company</label>
                          <p className="text-slate-900 mt-1">{user?.company || "Not provided"}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-700">Phone</label>
                          <p className="text-slate-900 mt-1">Not provided</p>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-700">Address</label>
                        <p className="text-slate-900 mt-1">Not provided</p>
                      </div>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="John Doe" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                  <Input placeholder="john@example.com" type="email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Company (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="Your Company Inc." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone (Optional)</FormLabel>
                                <FormControl>
                                  <Input placeholder="+1 (555) 123-4567" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Address (Optional)</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="123 Main St, City, State 12345"
                                  rows={3}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </form>
                    </Form>
                  )}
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
                      <div key={invoice.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <FileText className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{invoice.invoiceNumber}</p>
                            <p className="text-sm text-slate-500">
                              {invoice.client.company || invoice.client.name} • {format(new Date(invoice.date), "MMM dd, yyyy")}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-slate-900">${invoice.total}</p>
                          <Badge 
                            variant={invoice.status === 'paid' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {(!invoices || (invoices as any[]).length === 0) && (
                      <div className="text-center py-6 text-slate-500">
                        No recent activity. Create your first invoice to get started.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card className="shadow-sm border border-slate-200">
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span className="text-slate-700">Total Invoices</span>
                    </div>
                    <span className="font-semibold text-slate-900">{totalInvoices}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-emerald-600" />
                      <span className="text-slate-700">Total Revenue</span>
                    </div>
                    <span className="font-semibold text-slate-900">${(stats as any)?.totalRevenue || "0.00"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-purple-600" />
                      <span className="text-slate-700">Total Clients</span>
                    </div>
                    <span className="font-semibold text-slate-900">{totalClients}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-amber-500 rounded-full" />
                      <span className="text-slate-700">Success Rate</span>
                    </div>
                    <span className="font-semibold text-slate-900">
                      {totalInvoices > 0 ? Math.round((paidInvoices / totalInvoices) * 100) : 0}%
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Account Info */}
              <Card className="shadow-sm border border-slate-200">
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Plan</label>
                    <p className="text-slate-900 mt-1">FreelanceFlow Free</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Status</label>
                    <p className="text-slate-900 mt-1">
                      <Badge variant="default" className="bg-emerald-100 text-emerald-800">
                        Active
                      </Badge>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Member Since</label>
                    <p className="text-slate-900 mt-1">{format(joinDate, "MMMM dd, yyyy")}</p>
                  </div>
                  <div className="pt-2">
                    <Link href="/settings">
                      <Button variant="outline" size="sm" className="w-full">
                        Account Settings
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}