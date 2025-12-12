import { Link, useLocation } from "wouter";
import { 
  ShieldCheck, 
  Search, 
  BellRing, 
  Users, 
  Settings, 
  LogOut,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
  Filter,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function BusinessDashboard() {
  const [activeView, setActiveView] = useState("verifications");
  const [, setLocation] = useLocation();

  const handleCreateRequest = () => {
    setActiveView("alerts");
    // In a real app, this might open a modal, but here we switch to the alerts view which has the form
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col fixed inset-y-0 z-50">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <ShieldCheck size={18} />
            </div>
            ZeroVault <span className="text-slate-500 font-normal">Biz</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveView("verifications")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeView === "verifications" 
                ? "bg-indigo-600 text-white" 
                : "hover:bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            <ShieldCheck size={18} /> Verifications
          </button>
          
          <button
            onClick={() => setActiveView("alerts")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeView === "alerts" 
                ? "bg-indigo-600 text-white" 
                : "hover:bg-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            <BellRing size={18} /> New Request
          </button>

          <Link href="/business/customers">
             <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800">
               <Users size={18} /> Customers
             </button>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1">
          <Link href="/business/settings">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800">
              <Settings size={18} /> Settings
            </button>
          </Link>
          <Link href="/business">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800">
              <LogOut size={18} /> Logout
            </button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {activeView === "verifications" ? "Identity Verifications" : 
               activeView === "alerts" ? "Create Verification Request" : "Customer Directory"}
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage your secure customer interactions.</p>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="relative w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
               <Input className="pl-9 bg-white border-slate-200" placeholder="Search users..." />
             </div>
             <Button 
                onClick={handleCreateRequest}
                className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
             >
               <Plus size={16} /> New Request
             </Button>
          </div>
        </header>

        {activeView === "alerts" && (
          <div className="space-y-6">
            <Card className="border-slate-200 shadow-md bg-white overflow-hidden">
              <div className="border-b border-slate-100 bg-slate-50/80 p-6">
                <div className="flex items-center gap-3 mb-2">
                   <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg">
                     <BellRing size={20} />
                   </div>
                   <h2 className="text-xl font-bold text-slate-900">Initiate Customer Contact</h2>
                </div>
                <p className="text-slate-600 ml-11">
                  Notify a customer that you will be contacting them. This creates a verified alert on their device.
                </p>
              </div>
              
              <CardContent className="p-8">
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-3">
                     <Label className="text-slate-900 font-semibold text-base">Customer Identity</Label>
                     <Input 
                        placeholder="Enter Customer ID, Phone, or Email..." 
                        className="h-12 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 text-lg"
                     />
                     <p className="text-xs text-slate-500">
                        Target the user who will receive this alert.
                     </p>
                   </div>
                   
                   <div className="space-y-3">
                     <Label className="text-slate-900 font-semibold text-base">Communication Channel</Label>
                     <Select defaultValue="call">
                       <SelectTrigger className="h-12 border-slate-300 text-lg">
                         <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="call">Phone Call</SelectItem>
                         <SelectItem value="sms">SMS / Text</SelectItem>
                         <SelectItem value="email">Email</SelectItem>
                         <SelectItem value="visit">In-Person Visit</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>

                   <div className="space-y-4 col-span-2 bg-slate-50 p-6 rounded-xl border border-slate-200">
                     <Label className="text-slate-900 font-semibold text-base flex items-center gap-2">
                        <ShieldCheck size={18} className="text-indigo-600" />
                        Required Proofs (ZKP Request)
                     </Label>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                       {[
                         { id: "age", label: "Age > 18" },
                         { id: "residency", label: "Residency (State)" },
                         { id: "credit", label: "Credit Score > 700" },
                         { id: "license", label: "Valid Driver License" },
                         { id: "employment", label: "Employment Status" },
                         { id: "income", label: "Income Verification" },
                       ].map((item) => (
                         <div key={item.id} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors cursor-pointer">
                           <input 
                              type="checkbox" 
                              id={item.id} 
                              className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600 cursor-pointer" 
                           />
                           <label htmlFor={item.id} className="text-sm font-medium text-slate-700 cursor-pointer select-none">
                             {item.label}
                           </label>
                         </div>
                       ))}
                     </div>
                   </div>

                   <div className="space-y-3 col-span-2">
                     <Label className="text-slate-900 font-semibold text-base">Verification Context</Label>
                     <Input 
                        placeholder="e.g. Discussing suspicious transaction #9921..." 
                        className="h-12 border-slate-300 text-lg"
                     />
                   </div>
                   
                   <div className="col-span-2 pt-4 flex justify-end">
                     <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 gap-2 h-14 px-8 text-lg font-semibold shadow-xl shadow-slate-200">
                       <BellRing size={20} /> Send Verified Alert
                     </Button>
                   </div>
                </div>
              </CardContent>
            </Card>

            <h3 className="text-lg font-bold text-slate-900 mt-8">Request History</h3>
            <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time Sent</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { user: "Alex Doe (user_x92)", type: "Phone Call", status: "Authorized", time: "2 mins ago" },
                    { user: "Sarah Smith (user_k11)", type: "SMS", status: "Pending", time: "15 mins ago" },
                    { user: "Mike Jones (user_m22)", type: "Email", status: "Expired", time: "2 hours ago" },
                  ].map((row, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium text-slate-900">{row.user}</TableCell>
                      <TableCell className="flex items-center gap-2">
                         <Phone size={14} className="text-slate-400" /> {row.type}
                      </TableCell>
                      <TableCell>
                        {row.status === "Authorized" && (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200 shadow-none font-medium">Authorized</Badge>
                        )}
                        {row.status === "Pending" && (
                          <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-orange-200 shadow-none font-medium">Pending</Badge>
                        )}
                        {row.status === "Expired" && (
                          <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-slate-200 shadow-none font-medium">Expired</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-slate-500">{row.time}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="text-slate-500">Details</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        )}

        {activeView === "verifications" && (
          <div className="space-y-6">
             <div className="grid grid-cols-3 gap-6">
               <Card className="border-slate-200 shadow-sm bg-white">
                 <CardContent className="p-6">
                   <div className="text-sm font-medium text-slate-500">Active Requests</div>
                   <div className="text-3xl font-bold text-slate-900 mt-2">12</div>
                 </CardContent>
               </Card>
               <Card className="border-slate-200 shadow-sm bg-white">
                 <CardContent className="p-6">
                   <div className="text-sm font-medium text-slate-500">Verified Today</div>
                   <div className="text-3xl font-bold text-green-600 mt-2">145</div>
                 </CardContent>
               </Card>
               <Card className="border-slate-200 shadow-sm bg-white">
                 <CardContent className="p-6">
                   <div className="text-sm font-medium text-slate-500">Failed Checks</div>
                   <div className="text-3xl font-bold text-red-600 mt-2">3</div>
                 </CardContent>
               </Card>
             </div>

             <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
               <TableHeader className="bg-slate-50 border-b border-slate-100">
                  <div className="flex items-center justify-between p-4">
                    <h3 className="font-semibold text-slate-900">Recent Verification Logs</h3>
                    <Button variant="outline" size="sm" className="gap-2 text-slate-600">
                      <Filter size={14} /> Filter
                    </Button>
                  </div>
               </TableHeader>
               <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Verification Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead className="text-right">Proof</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: "tx_9921_abc", type: "Age > 21", status: "Verified", time: "10:42 AM" },
                    { id: "tx_8832_xyz", type: "Full Identity", status: "Verified", time: "10:15 AM" },
                    { id: "tx_7721_failed", type: "Residency Check", status: "Failed", time: "09:30 AM" },
                    { id: "tx_6654_def", type: "P2P Agreement", status: "Verified", time: "Yesterday" },
                  ].map((row, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-mono text-xs text-slate-500">{row.id}</TableCell>
                      <TableCell className="font-medium text-slate-900">{row.type}</TableCell>
                      <TableCell>
                        {row.status === "Verified" ? (
                          <div className="flex items-center gap-1.5 text-green-700 text-sm font-medium">
                            <CheckCircle2 size={14} /> Verified
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-red-600 text-sm font-medium">
                            <XCircle size={14} /> Failed
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-slate-500">{row.time}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="link" size="sm" className="text-indigo-600 h-auto p-0">View ZK Proof</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
             </Card>
          </div>
        )}
      </main>
    </div>
  );
}
