import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/theme-context";
import { User, Building, Lock, Bell, CreditCard, Download, Palette, Moon, Sun } from "lucide-react";

const profileFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
});

const passwordFormSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ProfileFormData = z.infer<typeof profileFormSchema>;
type PasswordFormData = z.infer<typeof passwordFormSchema>;

export default function Settings() {
  const [activeTab, setActiveTab] = useState("appearance");
  const { user } = useAuth();
  const { toast } = useToast();
  const { darkMode, toggleTheme } = useTheme();

  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      company: user?.company || "",
      phone: "",
      address: "",
    },
  });

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const handleProfileSubmit = async (data: ProfileFormData) => {
    // In a real app, this would make an API call to update the user profile
    toast({
      title: "Profile updated",
      description: "Your profile has been successfully updated.",
    });
  };

  const handlePasswordSubmit = async (data: PasswordFormData) => {
    // In a real app, this would make an API call to change the password
    toast({
      title: "Password changed",
      description: "Your password has been successfully changed.",
    });
    passwordForm.reset();
  };

  const tabs = [
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "profile", label: "Profile", icon: User },
    { id: "company", label: "Company", icon: Building },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "billing", label: "Billing", icon: CreditCard },
  ];

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
          <p className="text-slate-600 mt-1">Manage your account settings and preferences</p>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        <div className="flex">
          {/* Sidebar */}
          <div className="w-64 bg-white border-r border-slate-200 p-6">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? "bg-primary/10 text-primary"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6">
            {activeTab === "appearance" && (
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Appearance Settings</CardTitle>
                  <p className="text-slate-600">Customize how the application looks and feels.</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <h4 className="text-base font-medium">Theme</h4>
                        <p className="text-sm text-slate-600">
                          Switch between light and dark themes. Your preference will be saved automatically.
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <Sun className="w-4 h-4 text-orange-500" />
                          <Switch
                            checked={darkMode}
                            onCheckedChange={toggleTheme}
                            className="data-[state=checked]:bg-slate-900"
                          />
                          <Moon className="w-4 h-4 text-blue-600" />
                        </div>
                      </div>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Light Theme Preview</Label>
                        <div className="p-4 border rounded-lg bg-white">
                          <div className="space-y-2">
                            <div className="w-full h-2 bg-slate-200 rounded"></div>
                            <div className="w-3/4 h-2 bg-slate-100 rounded"></div>
                            <div className="w-1/2 h-2 bg-slate-100 rounded"></div>
                          </div>
                          <div className="mt-3 flex space-x-2">
                            <div className="w-6 h-6 bg-blue-500 rounded"></div>
                            <div className="w-6 h-6 bg-slate-200 rounded"></div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Dark Theme Preview</Label>
                        <div className="p-4 border rounded-lg bg-slate-900">
                          <div className="space-y-2">
                            <div className="w-full h-2 bg-slate-700 rounded"></div>
                            <div className="w-3/4 h-2 bg-slate-600 rounded"></div>
                            <div className="w-1/2 h-2 bg-slate-600 rounded"></div>
                          </div>
                          <div className="mt-3 flex space-x-2">
                            <div className="w-6 h-6 bg-blue-400 rounded"></div>
                            <div className="w-6 h-6 bg-slate-600 rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        </div>
                        <div className="flex-1">
                          <h5 className="font-medium text-slate-900">Automatic Theme Detection</h5>
                          <p className="text-sm text-slate-600 mt-1">
                            If you haven't set a preference, the app will automatically match your system's theme setting.
                            Your theme choice is saved locally and will persist across browser sessions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "profile" && (
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <p className="text-slate-600">Update your personal information and contact details.</p>
                </CardHeader>
                <CardContent>
                  <Form {...profileForm}>
                    <form onSubmit={profileForm.handleSubmit(handleProfileSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={profileForm.control}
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
                          control={profileForm.control}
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
                          control={profileForm.control}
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
                          control={profileForm.control}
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
                        control={profileForm.control}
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
                      <Button type="submit">Save Changes</Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}

            {activeTab === "company" && (
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                  <p className="text-slate-600">Manage your company details that appear on invoices.</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="company-name">Company Name</Label>
                      <Input id="company-name" placeholder="Your Company Inc." className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="company-email">Company Email</Label>
                      <Input id="company-email" type="email" placeholder="contact@company.com" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="company-phone">Company Phone</Label>
                      <Input id="company-phone" placeholder="+1 (555) 123-4567" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="company-address">Company Address</Label>
                      <Textarea 
                        id="company-address"
                        placeholder="123 Business Ave, Suite 100, City, State 12345"
                        rows={3}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="tax-id">Tax ID / EIN (Optional)</Label>
                      <Input id="tax-id" placeholder="12-3456789" className="mt-2" />
                    </div>
                    <Button>Save Company Information</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "security" && (
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <p className="text-slate-600">Update your password and security preferences.</p>
                </CardHeader>
                <CardContent>
                  <Form {...passwordForm}>
                    <form onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)} className="space-y-6">
                      <FormField
                        control={passwordForm.control}
                        name="currentPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Current Password</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={passwordForm.control}
                        name="newPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>New Password</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={passwordForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirm New Password</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit">Change Password</Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}

            {activeTab === "notifications" && (
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <p className="text-slate-600">Manage how you receive notifications about your invoices.</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-slate-900">Email Notifications</h4>
                        <p className="text-sm text-slate-600">Receive notifications via email</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-slate-900">Invoice Reminders</h4>
                        <p className="text-sm text-slate-600">Get reminded about overdue invoices</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-slate-900">Payment Confirmations</h4>
                        <p className="text-sm text-slate-600">Get notified when invoices are paid</p>
                      </div>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    <Button>Save Preferences</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "billing" && (
              <Card className="max-w-2xl">
                <CardHeader>
                  <CardTitle>Billing & Subscription</CardTitle>
                  <p className="text-slate-600">Manage your subscription and billing information.</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h4 className="font-medium text-slate-900">Current Plan</h4>
                      <p className="text-slate-600 mt-1">FreelanceFlow Free</p>
                      <p className="text-sm text-slate-500 mt-2">
                        You're currently on the free plan with unlimited invoices and clients.
                      </p>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-medium text-slate-900 mb-3">Billing History</h4>
                      <div className="text-center py-8 text-slate-500">
                        No billing history available for free plan.
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-medium text-slate-900 mb-3">Export Data</h4>
                      <p className="text-slate-600 mb-4">
                        Download your invoice and client data in CSV format.
                      </p>
                      <div className="flex space-x-3">
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export Invoices
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export Clients
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </>
  );
}