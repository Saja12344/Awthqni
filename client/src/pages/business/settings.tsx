import { ArrowLeft, Save, Shield, Lock, Bell, Building } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BusinessSettings() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link href="/business/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
            <p className="text-slate-500 text-sm">Manage your organization preferences.</p>
          </div>
        </div>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="api">API Keys</TabsTrigger>
          </TabsList>
          
          <TabsContent value="general" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Organization Profile</CardTitle>
                <CardDescription>Update your company details displayed to users.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label>Company Name</Label>
                  <Input defaultValue="Chase Bank Support" />
                </div>
                <div className="grid gap-2">
                  <Label>Support Email</Label>
                  <Input defaultValue="fraud-support@chase.com" />
                </div>
                <div className="grid gap-2">
                  <Label>Brand Color (Hex)</Label>
                  <div className="flex gap-2">
                     <div className="w-10 h-10 rounded border border-slate-200 bg-[#117ACA]" />
                     <Input defaultValue="#117ACA" className="font-mono" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Verification Rules</CardTitle>
                <CardDescription>Set default requirements for identity checks.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Require Biometric Confirmation</Label>
                    <p className="text-sm text-slate-500">Users must use FaceID/TouchID to approve requests</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Strict Location Matching</Label>
                    <p className="text-sm text-slate-500">Flag requests if user IP doesn't match Residency</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>API Access</CardTitle>
                <CardDescription>Manage keys for programmatic verification requests.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="p-4 bg-slate-900 text-slate-100 rounded-lg font-mono text-xs break-all relative group">
                    sk_live_51Mz...q3f9
                    <Button size="sm" variant="secondary" className="absolute top-2 right-2 h-6 text-xs">Copy</Button>
                 </div>
                 <Button variant="outline" className="w-full">Generate New Key</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
