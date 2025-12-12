import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode, Check, Shield, Lock, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Generate() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  return (
    <div className="p-4 pt-8 max-w-md mx-auto space-y-6">
       <div className="space-y-2">
        <h1 className="text-2xl font-bold font-mono tracking-tighter">GENERATE PROOF</h1>
        <p className="text-sm text-muted-foreground">Select data points to include in your Zero-Knowledge Proof.</p>
      </div>

      {!generated ? (
        <div className="space-y-6">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/20 text-primary">
                  <Shield size={20} />
                </div>
                <div>
                   <h3 className="font-bold text-sm">Target Identity</h3>
                   <p className="text-xs text-muted-foreground">Which document to verify against?</p>
                </div>
              </div>
              
              <Select defaultValue="license">
                <SelectTrigger className="bg-background border-primary/20">
                  <SelectValue placeholder="Select Document" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="license">Driver's License (Recommended)</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="national">National ID</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <div className="space-y-4">
             <h3 className="text-sm font-mono uppercase text-muted-foreground tracking-wider">Data Points</h3>
             
             <div className="space-y-3">
               {[
                 { id: "age", label: "Age Over 18", desc: "Prove age without revealing DOB", checked: true },
                 { id: "name", label: "Full Name", desc: "Reveal legal name", checked: false },
                 { id: "residency", label: "Residency Check", desc: "Prove state residency", checked: false },
                 { id: "photo", label: "Biometric Photo", desc: "Share ID photo", checked: false },
               ].map((item) => (
                 <div key={item.id} className="flex items-start space-x-3 p-3 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors">
                   <Checkbox id={item.id} defaultChecked={item.checked} className="mt-1 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground border-muted-foreground" />
                   <div className="grid gap-1.5 leading-none">
                     <Label
                       htmlFor={item.id}
                       className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                     >
                       {item.label}
                     </Label>
                     <p className="text-xs text-muted-foreground">
                       {item.desc}
                     </p>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <Button 
            className="w-full h-14 text-lg font-mono font-bold tracking-wider relative overflow-hidden group" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="animate-spin" /> GENERATING ZKP...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                 GENERATE QR <QrCode size={20} />
              </span>
            )}
          </Button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 text-center"
        >
          <Card className="bg-background border-primary shadow-[0_0_30px_-10px_rgba(0,255,255,0.3)]">
            <CardContent className="p-8 flex flex-col items-center gap-6">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-tr from-primary to-blue-600 rounded-xl blur opacity-75 animate-pulse" />
                <div className="relative bg-white p-4 rounded-xl">
                   <QrCode size={180} className="text-black" />
                </div>
                <div className="absolute bottom-[-10px] right-[-10px] bg-primary text-black p-2 rounded-full shadow-lg">
                  <Lock size={20} />
                </div>
              </div>
              
              <div>
                <h2 className="text-xl font-bold font-mono">PROOF READY</h2>
                <p className="text-xs text-muted-foreground mt-2 font-mono break-all">
                  zk_proof_0x8f2...a9d2
                </p>
                <div className="flex items-center justify-center gap-2 mt-2 text-xs text-primary bg-primary/10 py-1 px-3 rounded-full">
                  <Check size={12} /> Valid for 5:00 minutes
                </div>
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full" onClick={() => setGenerated(false)}>
            Generate New Proof
          </Button>
        </motion.div>
      )}
    </div>
  );
}
