import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  QrCode, 
  Users, 
  FileSignature, 
  Check, 
  Shield, 
  Smartphone,
  ArrowRightLeft,
  ChevronRight
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

export default function Agreement() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"scan" | "configure" | "success">("scan");
  const [agreementType, setAgreementType] = useState("contact");

  const handleScanMock = () => {
    // Simulate scanning a QR code
    setTimeout(() => {
      setStep("configure");
    }, 1500);
  };

  const handleCreateAgreement = () => {
    setTimeout(() => {
      setStep("success");
    }, 1000);
  };

  return (
    <div className="p-4 pt-8 max-w-md mx-auto space-y-6 pb-24">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => step === "scan" ? setLocation("/") : setStep("scan")}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-xl font-bold font-mono tracking-tighter">NEW AGREEMENT</h1>
      </div>

      {step === "scan" && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Scan Peer Identity</h2>
            <p className="text-sm text-muted-foreground">
              Scan the other party's QR code to initiate a secure handshake.
            </p>
          </div>

          <div className="relative aspect-square max-w-[280px] mx-auto bg-black rounded-3xl overflow-hidden border border-primary/20 shadow-[0_0_30px_-10px_rgba(0,255,255,0.2)]">
            {/* Camera Viewfinder UI */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-6">
              <div className="flex justify-between">
                <div className="w-8 h-8 border-t-2 border-l-2 border-primary rounded-tl-lg" />
                <div className="w-8 h-8 border-t-2 border-r-2 border-primary rounded-tr-lg" />
              </div>
              <div className="flex justify-between">
                <div className="w-8 h-8 border-b-2 border-l-2 border-primary rounded-bl-lg" />
                <div className="w-8 h-8 border-b-2 border-r-2 border-primary rounded-br-lg" />
              </div>
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="w-64 h-1 bg-primary/50 blur-sm animate-[scan_2s_ease-in-out_infinite]" />
            </div>

            <Button 
              variant="ghost" 
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 text-xs bg-black/50 backdrop-blur-md border border-white/10 hover:bg-black/70"
              onClick={handleScanMock}
            >
              Simulate Scan
            </Button>
            
            {/* Mock Camera Feed Background */}
            <div className="absolute inset-0 bg-secondary/20" />
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] bg-border flex-1" />
            <span className="text-xs text-muted-foreground uppercase">Or</span>
            <div className="h-[1px] bg-border flex-1" />
          </div>

          <div className="space-y-2">
             <Label>Manual Entry (User ID)</Label>
             <div className="flex gap-2">
               <Input placeholder="e.g. user_x9f2..." className="font-mono text-sm" />
               <Button onClick={handleScanMock}>Connect</Button>
             </div>
          </div>
        </motion.div>
      )}

      {step === "configure" && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="bg-primary/5 border-primary/20">
             <CardContent className="p-4 flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                 <Users size={24} />
               </div>
               <div>
                 <h3 className="font-bold">Connected to: AlexDoe.eth</h3>
                 <p className="text-xs text-muted-foreground font-mono">ID: 0x71...9A2C • Verified</p>
               </div>
               <div className="ml-auto text-green-500">
                 <Shield size={18} />
               </div>
             </CardContent>
          </Card>

          <div className="space-y-4">
            <h3 className="text-sm font-mono uppercase text-muted-foreground tracking-wider">Agreement Type</h3>
            <RadioGroup defaultValue="contact" onValueChange={setAgreementType} className="grid grid-cols-1 gap-3">
              {[
                { id: "contact", icon: Users, label: "Contact Exchange", desc: "Share verified phone/email card" },
                { id: "nda", icon: FileSignature, label: "Sign NDA", desc: "Mutual Non-Disclosure Agreement" },
                { id: "transaction", icon: ArrowRightLeft, label: "Verify Transaction", desc: "Proof of physical exchange" },
              ].map((type) => (
                <div key={type.id}>
                  <RadioGroupItem value={type.id} id={type.id} className="peer sr-only" />
                  <Label
                    htmlFor={type.id}
                    className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:bg-secondary/50 cursor-pointer transition-all"
                  >
                    <div className="p-2 rounded-lg bg-secondary text-secondary-foreground">
                      <type.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm">{type.label}</div>
                      <div className="text-xs text-muted-foreground">{type.desc}</div>
                    </div>
                    <div className="w-4 h-4 rounded-full border border-primary opacity-0 peer-data-[state=checked]:opacity-100 bg-primary shadow-[0_0_10px_#00FFFF]" />
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-mono uppercase text-muted-foreground tracking-wider">Result Preview</h3>
            <Card className="border-dashed">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Smartphone size={16} className="text-primary" />
                  <span className="text-muted-foreground">When scanned:</span>
                </div>
                <div className="p-3 bg-secondary/30 rounded-lg text-xs font-mono space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Action:</span>
                    <span className="text-foreground font-bold">MUTUAL_SIGN</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data Shared:</span>
                    <span className="text-foreground">
                      {agreementType === "contact" ? "Public Profile + Contact" : 
                       agreementType === "nda" ? "Legal Name + Timestamp" : "Transaction ID"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Storage:</span>
                    <span className="text-foreground">Local + ZK Proof</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Button size="lg" className="w-full font-mono font-bold" onClick={handleCreateAgreement}>
            CREATE AGREEMENT
          </Button>
        </motion.div>
      )}

      {step === "success" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center space-y-6 pt-10"
        >
          <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-4 animate-pulse">
            <Check size={48} />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Agreement Active</h2>
            <p className="text-muted-foreground">
              A secure channel has been established. Both parties have received the cryptographic proof.
            </p>
          </div>

          <Card className="w-full bg-card">
            <CardHeader className="pb-2">
               <CardTitle className="text-sm font-mono text-muted-foreground uppercase">Transaction Hash</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="bg-black/50 p-3 rounded-lg font-mono text-xs text-primary break-all">
                 0x92f...a1b2c3d4e5f6g7h8i9j0
               </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full" onClick={() => setLocation("/")}>
            Return Home
          </Button>
        </motion.div>
      )}
    </div>
  );
}
