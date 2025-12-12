import { Link } from "wouter";
import { ShieldCheck, Building2, Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function BusinessLanding() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <ShieldCheck size={20} />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">ZeroVault <span className="text-slate-500 font-normal">Business</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/">
              <a className="text-sm font-medium text-slate-500 hover:text-slate-900">Individual App</a>
            </Link>
            <Link href="/business/dashboard">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200">
                Dashboard Login
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Enterprise Identity Verification
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Verify customers. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Eliminate fraud.
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              The secure, zero-knowledge platform for businesses to verify customer identities and schedule authenticated communications.
            </p>

            <div className="flex items-center gap-4">
              <Link href="/business/dashboard">
                <Button size="lg" className="h-12 px-8 bg-slate-900 text-white hover:bg-slate-800 rounded-full">
                  Start Verification
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="h-12 px-8 rounded-full border-slate-200 text-slate-600 hover:bg-slate-50">
                Contact Sales
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-slate-400 text-sm font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-indigo-600 w-4 h-4" /> SOC2 Compliant
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-indigo-600 w-4 h-4" /> Zero-Knowledge
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-indigo-600 w-4 h-4" /> Instant API
              </div>
            </div>
          </div>

          {/* Abstract Dashboard Preview */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-violet-500/20 rounded-[2rem] blur-2xl" />
            <Card className="relative bg-white border-slate-200 shadow-2xl rounded-2xl overflow-hidden">
              <div className="bg-slate-50 border-b border-slate-100 p-4 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
              </div>
              <CardContent className="p-8 space-y-6">
                 <div className="flex items-center justify-between">
                   <div>
                     <div className="text-sm font-medium text-slate-500">Total Verifications</div>
                     <div className="text-3xl font-bold text-slate-900">24,592</div>
                   </div>
                   <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                     +12% this week
                   </div>
                 </div>
                 
                 <div className="space-y-3 pt-4">
                   {[1, 2, 3].map((i) => (
                     <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
                       <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                         <ShieldCheck size={18} />
                       </div>
                       <div className="flex-1">
                         <div className="h-2.5 w-24 bg-slate-200 rounded mb-1.5" />
                         <div className="h-2 w-16 bg-slate-100 rounded" />
                       </div>
                       <div className="h-2 w-8 bg-green-200 rounded" />
                     </div>
                   ))}
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
