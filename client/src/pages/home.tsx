import { motion } from "framer-motion";
import { Link } from "wouter";
import { Scan, Camera, Clock, ShieldCheck, ChevronRight, FileSignature, ArrowRight, Check, X } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_dark_digital_security_background_with_neon_accents.png";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="p-4 space-y-8 max-w-md mx-auto pt-8">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-mono tracking-tighter">ZERO_VAULT</h1>
          <p className="text-xs text-muted-foreground font-mono">SECURE. ANONYMOUS. VERIFIED.</p>
        </div>
        <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#00FFFF]" />
      </div>

      {/* ZKP QR Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative aspect-square w-full max-w-[200px] mx-auto rounded-3xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10 group cursor-pointer hover:scale-105 transition-transform duration-300"
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4 text-center">
          <div className="relative w-32 h-32 mb-2">
             {/* Animated QR Border */}
            <div className="absolute inset-0 border-2 border-primary/30 rounded-xl" />
            <div className="absolute inset-0 border-2 border-primary rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
            
            {/* Corner Markers */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary" />

            {/* Scanning Line Animation */}
            <motion.div 
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-primary shadow-[0_0_15px_#00FFFF] z-20"
            />

            <div className="w-full h-full bg-black flex items-center justify-center">
               <svg viewBox="0 0 100 100" className="w-full h-full p-2 opacity-90">
                 <path fill="currentColor" d="M10,10 h30 v30 h-30 z M60,10 h30 v30 h-30 z M10,60 h30 v30 h-30 z M50,50 h10 v10 h-10 z M70,70 h10 v10 h-10 z" className="text-foreground" />
                 <path fill="currentColor" d="M20,20 h10 v10 h-10 z M70,20 h10 v10 h-10 z M20,70 h10 v10 h-10 z" className="text-primary" />
               </svg>
            </div>
          </div>
          
          <h2 className="text-sm font-bold text-foreground">Identity Active</h2>
          <p className="text-[10px] text-muted-foreground">Tap to reveal Proof</p>
        </div>
        
        {/* Background Image Effect */}
        <img 
          src={heroBg} 
          alt="Security Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
      </motion.div>

      {/* Incoming Verification Alerts */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-3"
      >
         <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
           Verified Incoming Comms
         </h3>
         
         <div className="grid gap-3">
           {/* Data Access Request Card */}
           <Card className="bg-gradient-to-br from-secondary/50 to-background border-l-4 border-l-primary overflow-hidden relative group">
              <CardContent className="p-4 flex flex-col gap-3">
                 <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                       <div className="p-2 bg-primary/10 text-primary rounded-lg">
                          <ShieldCheck size={18} />
                       </div>
                       <div>
                          <h4 className="font-bold text-sm">Chase Bank Request</h4>
                          <span className="text-[10px] text-muted-foreground">ID: #REQ-9921</span>
                       </div>
                    </div>
                    <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-mono animate-pulse">
                      Action Required
                    </span>
                 </div>
                 
                 <div className="bg-secondary/30 rounded-lg p-3 space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">Requesting access to:</p>
                    <div className="flex flex-wrap gap-2">
                       {["Age > 21", "Residency: NY", "Credit Score"].map(tag => (
                         <span key={tag} className="text-[10px] bg-background border border-border px-2 py-1 rounded text-foreground font-mono">
                           {tag}
                         </span>
                       ))}
                    </div>
                 </div>

                 <div className="flex gap-2 mt-1">
                    <Button size="sm" className="flex-1 bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/20 h-8 text-xs font-bold gap-1">
                       <Check size={14} /> APPROVE
                    </Button>
                    <Button size="sm" className="flex-1 bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 h-8 text-xs font-bold gap-1">
                       <X size={14} /> DENY
                    </Button>
                 </div>
              </CardContent>
           </Card>

           <Card className="bg-gradient-to-br from-secondary/50 to-background border-l-4 border-l-orange-500 overflow-hidden relative group cursor-pointer hover:bg-secondary/70 transition-colors">
              <CardContent className="p-4 flex items-center gap-4">
                 <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                    <ShieldCheck size={20} />
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-start">
                       <h4 className="font-bold text-sm">Chase Bank Support</h4>
                       <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full font-mono flex items-center gap-1">
                         <ShieldCheck size={10} /> Authorized
                       </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 leading-tight">
                       Scheduled to call you regarding transaction #9921.
                    </p>
                    <div className="text-[10px] text-muted-foreground font-mono mt-2 flex items-center gap-2">
                       <Clock size={10} /> Expected in 2 mins
                    </div>
                 </div>
              </CardContent>
           </Card>
         </div>
      </motion.div>

      {/* Recent Activity Snippet */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
           <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recent Verifications</h3>
           <Link href="/management?tab=history">
             <Button variant="ghost" size="sm" className="text-xs h-8">View All</Button>
           </Link>
        </div>
        
        <Card className="p-0 overflow-hidden bg-card/50 border-border/50 backdrop-blur-md">
          {[
            { name: "Airport Gate B22", time: "2 mins ago", status: "Verified", type: "ID Proof" },
            { name: "City Library", time: "2 hours ago", status: "Verified", type: "Age Check" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 border-b border-border/50 last:border-0 hover:bg-secondary/30 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10 text-primary">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.time} • {item.type}</div>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </div>
          ))}
        </Card>
      </div>

      {/* P2P Agreement Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-1 rounded-3xl bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20"
      >
        <Card className="border-0 bg-background/90 backdrop-blur-xl overflow-hidden">
          <div className="p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-lg">P2P Agreements</h3>
                <p className="text-xs text-muted-foreground">Create secure contracts & handshakes</p>
              </div>
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <FileSignature size={20} />
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed">
              Scan a peer's QR code to instantly establish a verified agreement, sign an NDA, or exchange contact cards securely.
            </p>

            <Link href="/agreement">
              <Button className="w-full gap-2 group">
                Start New Agreement 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </Card>
      </motion.div>
      {/* Business Link (Footer) */}
      <div className="text-center pt-8 pb-4">
        <Link href="/business">
          <a className="text-[10px] text-muted-foreground hover:text-primary transition-colors font-mono uppercase tracking-widest">
            Enter Business Portal →
          </a>
        </Link>
      </div>
    </div>
  );
}
