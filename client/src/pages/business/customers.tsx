import { ArrowLeft, Search, Filter, MoreHorizontal, User, Phone, Mail, MapPin, ShieldCheck, History } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function BusinessCustomers() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/business/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft size={20} />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Customer Directory</h1>
              <p className="text-slate-500 text-sm">View and manage verified identities.</p>
            </div>
          </div>
          <div className="flex gap-2">
             <div className="relative w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
               <Input className="pl-9 bg-white" placeholder="Search by name, ID, phone..." />
             </div>
             <Button variant="outline" className="gap-2">
               <Filter size={16} /> Filters
             </Button>
          </div>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Identity</TableHead>
                <TableHead>Contact Info</TableHead>
                <TableHead>Trust Score</TableHead>
                <TableHead>Last Verified</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: "Alex Doe", id: "user_x92", email: "alex@example.com", phone: "+1 (555) 012-3456", score: 98, last: "2 mins ago", status: "Active" },
                { name: "Sarah Smith", id: "user_k11", email: "sarah@example.com", phone: "+1 (555) 987-6543", score: 85, last: "2 days ago", status: "Review" },
                { name: "Mike Jones", id: "user_m22", email: "mike@example.com", phone: "+1 (555) 456-7890", score: 42, last: "1 week ago", status: "Flagged" },
              ].map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-slate-500 font-mono">{user.id}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm flex items-center gap-1"><Mail size={12} className="text-slate-400"/> {user.email}</div>
                    <div className="text-sm flex items-center gap-1"><Phone size={12} className="text-slate-400"/> {user.phone}</div>
                  </TableCell>
                  <TableCell>
                    <div className={`font-bold ${user.score > 90 ? 'text-green-600' : user.score > 50 ? 'text-orange-600' : 'text-red-600'}`}>
                      {user.score}/100
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500">{user.last}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                      user.status === "Active" ? "bg-green-50 text-green-700 border-green-200" :
                      user.status === "Flagged" ? "bg-red-50 text-red-700 border-red-200" :
                      "bg-orange-50 text-orange-700 border-orange-200"
                    }>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">Details</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                               <User size={16} />
                             </div>
                             {user.name}
                          </DialogTitle>
                        </DialogHeader>
                        
                        <div className="space-y-6 mt-4">
                           <div className="grid grid-cols-2 gap-4">
                              <div className="p-3 bg-slate-50 rounded-lg space-y-1">
                                 <div className="text-xs text-slate-500">Trust Score</div>
                                 <div className="text-2xl font-bold text-slate-900">{user.score}</div>
                              </div>
                              <div className="p-3 bg-slate-50 rounded-lg space-y-1">
                                 <div className="text-xs text-slate-500">Verification Level</div>
                                 <div className="text-sm font-medium flex items-center gap-1 text-slate-900">
                                   <ShieldCheck size={14} className="text-indigo-600"/> L3 - Biometric
                                 </div>
                              </div>
                           </div>

                           <div className="space-y-3">
                             <h4 className="text-sm font-medium text-slate-900 flex items-center gap-2">
                               <History size={14} /> Activity Log
                             </h4>
                             <ScrollArea className="h-[200px] border border-slate-100 rounded-lg p-2">
                               {[1,2,3,4].map((i) => (
                                 <div key={i} className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded text-sm">
                                   <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2" />
                                   <div>
                                     <div className="font-medium">Identity Verified via ZKP</div>
                                     <div className="text-xs text-slate-500">Yesterday at 14:30 • Approved Age & Residency</div>
                                   </div>
                                 </div>
                               ))}
                             </ScrollArea>
                           </div>

                           <div className="flex gap-2">
                             <Button className="flex-1" variant="outline">Reset History</Button>
                             <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">Flag Account</Button>
                           </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
