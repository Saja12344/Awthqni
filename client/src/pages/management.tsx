import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  AlertTriangle, 
  Trash2, 
  History, 
  CreditCard, 
  GraduationCap, 
  Car, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  ShieldAlert,
  Fingerprint
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Management() {
  const search = useSearch();
  const searchParams = new URLSearchParams(search);
  const defaultTab = searchParams.get("tab") || "cards";
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) {
      setActiveTab(tab);
    }
  }, [search]);

  return (
    <div className="p-4 pt-8 max-w-md mx-auto h-full flex flex-col">
      <h1 className="text-2xl font-bold font-mono tracking-tighter mb-6">MANAGEMENT</h1>

      <Tabs defaultValue="cards" value={activeTab} onValueChange={setActiveTab} className="w-full flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-3 bg-secondary/50 p-1 rounded-xl mb-6">
          <TabsTrigger value="killswitch" className="data-[state=active]:bg-destructive data-[state=active]:text-white rounded-lg text-xs font-mono">KILL SWITCH</TabsTrigger>
          <TabsTrigger value="cards" className="data-[state=active]:bg-primary data-[state=active]:text-black rounded-lg text-xs font-mono">DOCUMENTS</TabsTrigger>
          <TabsTrigger value="history" className="data-[state=active]:bg-secondary-foreground data-[state=active]:text-secondary rounded-lg text-xs font-mono">HISTORY</TabsTrigger>
        </TabsList>

        {/* KILL SWITCH SECTION */}
        <TabsContent value="killswitch" className="space-y-6">
          <Card className="bg-destructive/10 border-destructive/50 overflow-hidden">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto text-destructive animate-pulse">
                <AlertTriangle size={32} />
              </div>
              <h2 className="text-xl font-bold text-destructive">EMERGENCY LOCKDOWN</h2>
              <p className="text-sm text-muted-foreground">
                Revoke all active identity tokens immediately. This will disconnect any ongoing sessions.
              </p>
              <Button variant="destructive" className="w-full font-mono font-bold tracking-widest h-12">
                ACTIVATE KILL SWITCH
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-sm font-mono text-muted-foreground uppercase">Data Purge</h3>
            <Card className="bg-secondary/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium text-sm">Clear Interaction History</div>
                  <div className="text-xs text-muted-foreground">Delete all logs of where ID was used</div>
                </div>
                <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 size={18} />
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-secondary/20">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium text-sm">Reset All Permissions</div>
                  <div className="text-xs text-muted-foreground">Revoke all 3rd party access grants</div>
                </div>
                <Button size="icon" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                  <ShieldAlert size={18} />
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* DOCUMENTS / CARDS SECTION */}
        <TabsContent value="cards" className="space-y-4">
          <div className="grid gap-4">
            {[
              { title: "Driver's License", type: "Government ID", icon: Car, status: "Active", color: "text-blue-400" },
              { title: "University Degree", type: "Education", icon: GraduationCap, status: "Verified", color: "text-yellow-400" },
              { title: "National ID", type: "Government ID", icon: Fingerprint, status: "Active", color: "text-primary" },
            ].map((doc, i) => (
              <Dialog key={i}>
                <DialogTrigger asChild>
                  <Card className="hover:bg-secondary/50 transition-colors cursor-pointer border-l-4 border-l-primary/50 group">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-secondary ${doc.color}`}>
                          <doc.icon size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-sm">{doc.title}</h3>
                          <p className="text-xs text-muted-foreground">{doc.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-mono">{doc.status}</span>
                         <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-xs sm:max-w-md bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                       <doc.icon className="w-5 h-5 text-primary" /> {doc.title}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                       <h4 className="text-xs font-mono text-muted-foreground mb-3 uppercase tracking-wider">Selective Disclosure Settings</h4>
                       <div className="space-y-3">
                         {["Full Name", "Date of Birth", "Address", "ID Number", "Photo"].map((field) => (
                           <div key={field} className="flex items-center justify-between">
                             <span className="text-sm">{field}</span>
                             <Switch defaultChecked={["Full Name", "Photo"].includes(field)} />
                           </div>
                         ))}
                       </div>
                    </div>
                    <Button className="w-full">Update Disclosure Preferences</Button>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
            
            <Button variant="outline" className="w-full border-dashed h-16 text-muted-foreground hover:text-primary hover:border-primary/50">
              + Add New Document
            </Button>
          </div>
        </TabsContent>

        {/* HISTORY SECTION */}
        <TabsContent value="history" className="h-full">
          <ScrollArea className="h-[500px] w-full pr-4">
            <div className="space-y-8 relative">
              {/* Timeline Line */}
              <div className="absolute left-2 top-2 bottom-0 w-[1px] bg-border" />
              
              {[
                { date: "Today", events: [
                  { title: "Age Verification", loc: "Liquor Store #42", time: "18:45", allowed: "DOB > 21", icon: Eye },
                  { title: "Identity Proof", loc: "TechCorp Office", time: "09:12", allowed: "Full ID", icon: User }
                ]},
                { date: "Yesterday", events: [
                  { title: "Address Check", loc: "Rental Agency", time: "14:30", allowed: "Address Only", icon: EyeOff }
                ]}
              ].map((group, i) => (
                <div key={i} className="space-y-4">
                  <h3 className="text-xs font-mono text-muted-foreground pl-8">{group.date}</h3>
                  <div className="space-y-4">
                    {group.events.map((event, j) => (
                      <div key={j} className="flex gap-4 relative">
                        <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-background border-2 border-primary z-10" />
                        <Card className="flex-1 ml-8 hover:bg-secondary/30 transition-colors">
                          <CardContent className="p-3">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-sm">{event.title}</h4>
                              <span className="text-[10px] text-muted-foreground font-mono">{event.time}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>{event.loc}</span>
                              <span className="flex items-center gap-1 bg-primary/5 text-primary px-1.5 py-0.5 rounded">
                                {event.allowed}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function User({ className }: { className?: string }) {
  return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
}
