import { motion } from "framer-motion";
import { Link } from "wouter";
import { Scan, Camera, Clock, ShieldCheck, ChevronRight, FileSignature, ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_dark_digital_security_background_with_neon_accents.png";
import { Card } from "@/components/ui/card";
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
        className="relative aspect-square w-full max-w-[300px] mx-auto rounded-3xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10 group"
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-6 text-center">
          <div className="relative w-48 h-48 mb-6">
             {/* Animated QR Border */}
            <div className="absolute inset-0 border-2 border-primary/30 rounded-xl" />
            <div className="absolute inset-0 border-2 border-primary rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
            
            {/* Corner Markers */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />

            {/* Scanning Line Animation */}
            <motion.div 
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-primary shadow-[0_0_15px_#00FFFF] z-20"
            />

            <div className="w-full h-full bg-black flex items-center justify-center">
               <svg viewBox="0 0 100 100" className="w-full h-full p-4 opacity-80">
                 <path fill="currentColor" d="M10,10 h30 v30 h-30 z M60,10 h30 v30 h-30 z M10,60 h30 v30 h-30 z M50,50 h10 v10 h-10 z M70,70 h10 v10 h-10 z" className="text-foreground" />
                 <path fill="currentColor" d="M20,20 h10 v10 h-10 z M70,20 h10 v10 h-10 z M20,70 h10 v10 h-10 z" className="text-primary" />
               </svg>
            </div>
          </div>
          
          <h2 className="text-lg font-bold text-foreground">Identity Active</h2>
          <p className="text-xs text-muted-foreground mt-1">Tap to reveal ZKP Proof</p>
        </div>
        
        {/* Background Image Effect */}
        <img 
          src={heroBg} 
          alt="Security Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Scan, label: "Scan QR", color: "text-primary" },
          { icon: Camera, label: "Camera", color: "text-foreground" },
          { icon: Clock, label: "History", color: "text-foreground" },
        ].map((action, i) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center justify-center p-4 rounded-2xl bg-secondary/50 border border-border hover:border-primary/50 hover:bg-secondary transition-colors gap-2"
          >
            <div className={`p-2 rounded-full bg-background ${action.color}`}>
              <action.icon size={24} />
            </div>
            <span className="text-xs font-medium">{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Recent Activity Snippet */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
           <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recent Verifications</h3>
           <Button variant="ghost" size="sm" className="text-xs h-8">View All</Button>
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
    </div>
  );
}
