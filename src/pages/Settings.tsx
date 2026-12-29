import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  User as UserIcon,
  Mail,
  Briefcase,
  GraduationCap,
  MapPin,
  Upload,
  Lock,
  Building2,
  Phone,
  Globe,
  UploadCloud,
  FileImage,
  Signature,
  Save,
  Trash2,
  Image as ImageIcon,
  Key
} from "lucide-react";

type CompanySettings = {
  name: string;
  address: string;
  email: string;
  phone: string;
  website: string;
};

const defaultOrgSettings: CompanySettings = {
  name: "RSverse",
  address: "Kailarash, Morena, Madhya Pradesh, India - 476224",
  email: "service@rsverse.technoml.in",
  phone: "+91 7869021171",
  website: "https://www.rsverse.technoml.in",
};

const SettingsPage = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");

  // Tab State
  const [activeTab, setActiveTab] = useState<string>("profile");

  // Profile Form State
  const [profile, setProfile] = useState({
    full_name: "",
    phone: "",
    company: "",
    email: "",
    avatar_url: "",
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Security Form State
  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const [updatingPassword, setUpdatingPassword] = useState(false);

  // Admin Organization Form State
  const [orgForm, setOrgForm] = useState<CompanySettings>(defaultOrgSettings);
  const [logo, setLogo] = useState<string | null>(null);
  const [signature, setSignature] = useState<string | null>(null);
  const [savingOrg, setSavingOrg] = useState(false);

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please log in to access settings.");
      navigate("/login?redirectTo=" + encodeURIComponent(location.pathname));
    }
  }, [user, authLoading, navigate, location.pathname]);

  // Sync active tab with search parameter or defaults
  useEffect(() => {
    if (tabParam === "security") {
      setActiveTab("security");
    } else if (tabParam === "profile") {
      setActiveTab("profile");
    } else if (tabParam === "organization" && isAdmin) {
      setActiveTab("organization");
    } else {
      setActiveTab(isAdmin ? "organization" : "profile");
    }
  }, [tabParam, isAdmin]);

  // Load Profile and Org Settings on mount / when user loads
  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  useEffect(() => {
    if (isAdmin) {
      loadOrgSettings();
    }
  }, [isAdmin]);

  const fetchProfile = async () => {
    if (!user) return;
    setProfileLoading(true);
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, email, phone, company, avatar_url")
        .eq("user_id", user.id)
        .maybeSingle();
      
      if (error) {
        console.error("Error fetching profile:", error.message);
        setProfile((prev) => ({ ...prev, email: user.email || "" }));
      } else if (data) {
        setProfile({
          full_name: data.full_name || "",
          email: data.email || user.email || "",
          phone: data.phone || "",
          company: data.company || "",
          avatar_url: data.avatar_url || "",
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setProfileLoading(false);
    }
  };

  const loadOrgSettings = () => {
    const savedForm = localStorage.getItem("technoml_admin_settings");
    if (savedForm) {
      try {
        setOrgForm(JSON.parse(savedForm));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }

    const savedLogo = localStorage.getItem("technoml_admin_logo");
    if (savedLogo) {
      setLogo(savedLogo);
    }

    const savedSignature = localStorage.getItem("technoml_admin_signature");
    if (savedSignature) {
      setSignature(savedSignature);
    }
  };

  // Profile Handlers
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        phone: profile.phone,
        company: profile.company,
      })
      .eq("user_id", user.id);

    if (error) {
      toast.error(error.message);
    } else {
      await supabase.auth.updateUser({
        data: { full_name: profile.full_name },
      });
      toast.success("Profile updated successfully.");
    }
    setSavingProfile(false);
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      if (!event.target.files || event.target.files.length === 0) return;
      setUploadingAvatar(true);
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const filePath = `${user?.id}-${Math.random()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, file);
      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(filePath);

      const { error: updateError } = await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('user_id', user!.id);
      if (updateError) throw updateError;

      await supabase.auth.updateUser({
        data: { avatar_url: publicUrl },
      });

      setProfile(prev => ({ ...prev, avatar_url: publicUrl }));
      toast.success("Avatar updated successfully!");
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Error uploading avatar");
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Password Handlers
  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      return toast.error("Passwords do not match");
    }
    if (passwords.new.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    setUpdatingPassword(true);
    const { error } = await supabase.auth.updateUser({ password: passwords.new });
    setUpdatingPassword(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password updated successfully");
      setPasswords({ new: "", confirm: "" });
    }
  };

  // Org Handlers
  const handleSaveOrgSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingOrg(true);
    setTimeout(() => {
      localStorage.setItem("technoml_admin_settings", JSON.stringify(orgForm));
      setSavingOrg(false);
      toast.success("Company settings saved successfully");
    }, 500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, key: "technoml_admin_logo" | "technoml_admin_signature") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size exceeds 2MB limit");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      localStorage.setItem(key, base64);
      if (key === "technoml_admin_logo") {
        setLogo(base64);
        toast.success("Logo uploaded successfully");
      } else {
        setSignature(base64);
        toast.success("Signature uploaded successfully");
      }
    };
    reader.onerror = () => {
      toast.error("Failed to read file");
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (key: "technoml_admin_logo" | "technoml_admin_signature") => {
    localStorage.removeItem(key);
    if (key === "technoml_admin_logo") {
      setLogo(null);
      toast.success("Logo removed");
    } else {
      setSignature(null);
      toast.success("Signature removed");
    }
  };

  if (authLoading || (user && profileLoading)) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
          <p className="text-sm text-muted-foreground font-medium">Loading settings...</p>
        </div>
      </div>
    );
  }

  const initials = profile.full_name
    ? profile.full_name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div className="space-y-6 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-display">Account Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your account preferences, profile details, and security settings.</p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(val) => {
          setActiveTab(val);
          setSearchParams({ tab: val });
        }}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-2 md:inline-flex md:w-auto bg-muted p-1 rounded-xl">
          <TabsTrigger value="profile" className="rounded-lg px-4 py-2 text-sm font-medium transition-all">
            Profile Settings
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-lg px-4 py-2 text-sm font-medium transition-all">
            Security & Password
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger value="organization" className="rounded-lg px-4 py-2 text-sm font-medium transition-all col-span-2 md:col-span-1 mt-1 md:mt-0">
              Organization Settings
            </TabsTrigger>
          )}
        </TabsList>

        {/* Profile Settings Tab */}
        <TabsContent value="profile">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Avatar Column */}
            <Card className="border border-border/50 shadow-sm flex flex-col items-center text-center p-6 h-fit bg-card">
              <div className="h-28 w-28 rounded-full border-4 border-card shadow-lg bg-gradient-to-br from-primary/20 to-accent flex items-center justify-center text-primary text-3xl font-bold mb-4 overflow-hidden relative group">
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  initials
                )}
                <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-[10px] font-medium cursor-pointer transition-opacity duration-200">
                  <Upload size={18} className="mb-1" />
                  <span>{uploadingAvatar ? "Uploading..." : "Upload Photo"}</span>
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" disabled={uploadingAvatar} />
                </label>
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">{profile.full_name || "User Profile"}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{profile.email}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                {isAdmin ? "Administrator" : "Student"}
              </p>
            </Card>

            {/* Profile Form */}
            <Card className="md:col-span-2 border border-border/50 shadow-sm bg-card">
              <CardHeader>
                <CardTitle>Personal Details</CardTitle>
                <CardDescription>Update your personal information and contact details.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="full_name">Full Name</Label>
                      <div className="relative">
                        <UserIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        <Input
                          id="full_name"
                          value={profile.full_name}
                          onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                          className="pl-9"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/30" />
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          className="pl-9 bg-muted/50 cursor-not-allowed text-muted-foreground/80"
                          disabled
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className="pl-9"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company / School</Label>
                      <div className="relative">
                        {isAdmin ? (
                          <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        ) : (
                          <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        )}
                        <Input
                          id="company"
                          value={profile.company}
                          onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                          className="pl-9"
                          placeholder={isAdmin ? "Company Name" : "College/School Name"}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button type="submit" disabled={savingProfile} className="gap-2 rounded-xl">
                      <Save size={16} />
                      {savingProfile ? "Saving..." : "Save Profile"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border border-border/50 shadow-sm bg-card">
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Ensure your account is using a secure, strong password.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordUpdate} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="new_password">New Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                    <Input
                      id="new_password"
                      type="password"
                      value={passwords.new}
                      onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                      className="pl-9"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm_password">Confirm New Password</Label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                    <Input
                      id="confirm_password"
                      type="password"
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                      className="pl-9"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button type="submit" disabled={updatingPassword} className="gap-2 rounded-xl">
                    <Lock size={16} />
                    {updatingPassword ? "Updating..." : "Update Password"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Organization Settings Tab (Admin Only) */}
        {isAdmin && (
          <TabsContent value="organization">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Media Column */}
              <div className="space-y-6">
                {/* Logo Upload */}
                <Card className="border border-border/50 shadow-sm p-6 flex flex-col items-center bg-card">
                  <h3 className="font-semibold text-sm mb-4 text-foreground w-full text-left">Company Logo</h3>
                  <div className="h-28 w-28 rounded-xl border border-dashed border-border flex items-center justify-center relative overflow-hidden bg-muted/20 mb-4">
                    {logo ? (
                      <img src={logo} alt="Company Logo" className="h-full w-full object-contain p-2" />
                    ) : (
                      <ImageIcon className="h-10 w-10 text-muted-foreground/40" />
                    )}
                  </div>
                  <div className="flex gap-2 w-full">
                    <label className="flex-1 cursor-pointer">
                      <span className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border border-input rounded-xl hover:bg-muted/50 transition-colors text-foreground">
                        <UploadCloud size={14} />
                        Upload
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, "technoml_admin_logo")}
                        className="hidden"
                      />
                    </label>
                    {logo && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="rounded-xl shrink-0 h-8 w-8"
                        onClick={() => removeImage("technoml_admin_logo")}
                      >
                        <Trash2 size={14} />
                      </Button>
                    )}
                  </div>
                </Card>

                {/* Signature Upload */}
                <Card className="border border-border/50 shadow-sm p-6 flex flex-col items-center bg-card">
                  <h3 className="font-semibold text-sm mb-4 text-foreground w-full text-left">Authority Signature</h3>
                  <div className="h-20 w-full rounded-xl border border-dashed border-border flex items-center justify-center relative overflow-hidden bg-muted/20 mb-4">
                    {signature ? (
                      <img src={signature} alt="Authority Signature" className="h-full w-full object-contain p-2" />
                    ) : (
                      <Signature className="h-8 w-8 text-muted-foreground/40" />
                    )}
                  </div>
                  <div className="flex gap-2 w-full">
                    <label className="flex-1 cursor-pointer">
                      <span className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border border-input rounded-xl hover:bg-muted/50 transition-colors text-foreground">
                        <UploadCloud size={14} />
                        Upload
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, "technoml_admin_signature")}
                        className="hidden"
                      />
                    </label>
                    {signature && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="rounded-xl shrink-0 h-8 w-8"
                        onClick={() => removeImage("technoml_admin_signature")}
                      >
                        <Trash2 size={14} />
                      </Button>
                    )}
                  </div>
                </Card>
              </div>

              {/* Form Column */}
              <Card className="md:col-span-2 border border-border/50 shadow-sm bg-card">
                <CardHeader>
                  <CardTitle>Organization Profile</CardTitle>
                  <CardDescription>Configure public organization info used in certificates and receipts.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveOrgSettings} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="org_name">Organization Name</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        <Input
                          id="org_name"
                          value={orgForm.name}
                          onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                          className="pl-9"
                          placeholder="RSverse"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="org_address">Address</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        <Input
                          id="org_address"
                          value={orgForm.address}
                          onChange={(e) => setOrgForm({ ...orgForm, address: e.target.value })}
                          className="pl-9"
                          placeholder="Full Address"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="org_email">Contact Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                          <Input
                            id="org_email"
                            type="email"
                            value={orgForm.email}
                            onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })}
                            className="pl-9"
                            placeholder="email@rsverse.com"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="org_phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                          <Input
                            id="org_phone"
                            value={orgForm.phone}
                            onChange={(e) => setOrgForm({ ...orgForm, phone: e.target.value })}
                            className="pl-9"
                            placeholder="+91 XXXXX XXXXX"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="org_website">Website URL</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
                        <Input
                          id="org_website"
                          type="url"
                          value={orgForm.website}
                          onChange={(e) => setOrgForm({ ...orgForm, website: e.target.value })}
                          className="pl-9"
                          placeholder="https://www.example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <Button type="submit" disabled={savingOrg} className="gap-2 rounded-xl">
                        <Save size={16} />
                        {savingOrg ? "Saving..." : "Save Settings"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default SettingsPage;
