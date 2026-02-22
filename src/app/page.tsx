
"use client"

import { AppShell } from "@/components/layout/app-shell"
import { LiveResults } from "@/components/dashboard/live-results"
import { ResultsSearch } from "@/components/dashboard/results-search"
import { TrendsChart } from "@/components/analytics/trends-chart"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { ContactForm } from "@/components/contact/contact-form"
import { 
  CirclePlus, 
  Wallet, 
  ShieldCheck, 
  Zap,
  TrendingUp,
  Radio,
  ArrowRight,
  MessageSquare
} from "lucide-react"

export default function DashboardPage() {
  const handleOpenScanner = () => {
    window.dispatchEvent(new CustomEvent('open-scanner'));
  };

  const handleOpenLive = () => {
    window.dispatchEvent(new CustomEvent('open-live'));
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'lottery-hero');

  return (
    <AppShell>
      <div className="space-y-6 md:space-y-8 pb-12">
        {/* Hero Image Section */}
        {heroImage && (
          <div className="relative w-full aspect-[21/9] md:aspect-[3.5/1] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 bg-muted group animate-float">
            <Image 
              src={heroImage.imageUrl} 
              alt={heroImage.description}
              fill
              className="object-cover transition-transform [transition-duration:10000ms] group-hover:scale-110"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6 md:p-10">
              <div className="space-y-1 relative z-10">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(0,255,255,1)]" />
                   <p className="text-secondary font-black text-[10px] uppercase tracking-[0.3em] drop-shadow-md">Professional Lotto Analysis</p>
                </div>
                <h2 className="text-white text-xl md:text-5xl font-black tracking-tighter drop-shadow-lg leading-tight">
                  Real-Time <br />
                  <span className="text-secondary">PCSO Studio</span>
                </h2>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] animate-pulse" />
          </div>
        )}

        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">Good Morning, Juan dela Cruz</h1>
            <p className="text-sm text-muted-foreground">
              Your ticket dashboard is synced across 3 devices.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="flex-1 md:flex-none bg-white shadow-sm border-none text-xs md:text-sm h-11 px-6 rounded-xl font-bold">
              <Wallet className="mr-2 h-4 w-4" />
              Manage Funds
            </Button>
            <Button onClick={handleOpenScanner} className="flex-1 md:flex-none shadow-lg shadow-primary/20 font-bold text-xs md:text-sm h-11 px-6 rounded-xl">
              <CirclePlus className="mr-2 h-4 w-4" />
              Scan New Ticket
            </Button>
          </div>
        </div>

        {/* Results Search Studio */}
        <ResultsSearch />

        {/* Real-Time Results Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg md:text-xl font-bold flex items-center gap-2 text-foreground">
              <Zap className="w-5 h-5 text-secondary" />
              Live PCSO Results
            </h2>
            <Button 
              onClick={handleOpenLive}
              className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-200 h-10 px-6 rounded-xl font-black text-[10px] tracking-widest uppercase group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Radio className="mr-2 h-4 w-4 animate-pulse" />
              Watch Live Draw
              <span className="ml-2 w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </Button>
          </div>
          <LiveResults />
        </section>

        {/* Analytics Overview */}
        <section className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          <div className="overflow-hidden h-full">
            <TrendsChart />
          </div>
          <div className="hidden lg:flex flex-col items-center justify-center border-2 border-dashed border-primary/10 rounded-3xl p-8 bg-primary/5 text-center space-y-4">
            <TrendingUp className="w-16 h-16 text-primary opacity-20 animate-bounce" />
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-primary">Advanced Frequency Analysis</h3>
              <p className="text-sm text-muted-foreground max-w-[280px] mx-auto">
                Discover which numbers are overdue for a draw using our professional Pattern Heatmap Studio.
              </p>
            </div>
            <Button 
              variant="outline" 
              className="rounded-full border-primary/20 bg-white text-primary font-black text-[10px] tracking-widest uppercase hover:bg-primary hover:text-white transition-all px-8"
              onClick={() => window.dispatchEvent(new CustomEvent('open-analytics'))}
            >
              Open Pattern Studio <ArrowRight className="ml-2 w-3 h-3" />
            </Button>
          </div>
        </section>

        {/* Bottom Banner */}
        <section className="rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-br from-primary to-primary/80 p-6 md:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-md">
              <h3 className="text-xl md:text-3xl font-black mb-3 tracking-tighter">Maximize Your Winning Odds</h3>
              <p className="text-sm md:text-base text-white/80 mb-8 leading-relaxed">
                Use our AI-driven historical trend analysis to make informed decisions for your next draw.
              </p>
              <Button className="w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-white font-black text-xs uppercase tracking-[0.2em] border-none shadow-lg px-10 h-14 rounded-2xl">
                Upgrade to Premium
              </Button>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <div className="flex-1 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[120px]">
                <p className="text-2xl md:text-4xl font-black mb-1">94%</p>
                <p className="text-[10px] uppercase font-black tracking-widest text-white/70">Sync Rate</p>
              </div>
              <div className="flex-1 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 text-center min-w-[120px]">
                <p className="text-2xl md:text-4xl font-black mb-1">2ms</p>
                <p className="text-[10px] uppercase font-black tracking-widest text-white/70">Scan Time</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[80px]" />
        </section>

        {/* Home Contact Form Section */}
        <section className="pt-20">
          <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-[2.5rem] bg-white shadow-xl border border-primary/5">
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/3 space-y-6">
                <div className="p-3 bg-primary/10 rounded-2xl w-fit">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-primary tracking-tighter uppercase leading-tight">Get in Touch</h2>
                  <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                    Have a technical question or need help with a scan? Send us a message and we'll respond as soon as possible.
                  </p>
                </div>
                <div className="space-y-3 pt-4 border-t border-dashed">
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-primary">
                    <ShieldCheck className="w-4 h-4" /> Secure Communication
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-primary">
                    <TrendingUp className="w-4 h-4" /> 24/7 Support Monitor
                  </div>
                </div>
              </div>
              <div className="md:w-2/3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Security Footer Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-muted-foreground/60 py-6">
          <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.2em]">
            <ShieldCheck className="w-4 h-4" />
            256-bit Encrypted
          </div>
          <div className="hidden sm:block w-1.5 h-1.5 bg-muted-foreground/20 rounded-full" />
          <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.2em]">
            <TrendingUp className="w-4 h-4" />
            Verified PCSO Stats
          </div>
        </div>
      </div>
    </AppShell>
  )
}
