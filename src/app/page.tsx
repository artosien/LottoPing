
"use client"

import { AppShell } from "@/components/layout/app-shell"
import { LiveResults } from "@/components/dashboard/live-results"
import { LotteryHeatmap } from "@/components/analytics/heatmap"
import { TrendsChart } from "@/components/analytics/trends-chart"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { 
  CirclePlus, 
  Wallet, 
  ShieldCheck, 
  Zap,
  TrendingUp
} from "lucide-react"

export default function DashboardPage() {
  const handleOpenScanner = () => {
    window.dispatchEvent(new CustomEvent('open-scanner'));
  };

  const heroImage = PlaceHolderImages.find(img => img.id === 'lottery-hero');

  return (
    <AppShell>
      <div className="space-y-6 md:space-y-8 pb-12">
        {/* Hero Image Section */}
        {heroImage && (
          <div className="relative w-full aspect-[21/9] md:aspect-[3/1] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/10">
            <Image 
              src={heroImage.imageUrl} 
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6 md:p-10">
              <div className="space-y-1">
                <p className="text-secondary font-black text-[10px] uppercase tracking-[0.3em]">Next Generation Analysis</p>
                <h2 className="text-white text-xl md:text-3xl font-black tracking-tight">Real-Time PCSO Insights</h2>
              </div>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">Good Morning, Alexander</h1>
            <p className="text-sm text-muted-foreground">
              Your ticket dashboard is synced across 3 devices.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="flex-1 md:flex-none bg-white shadow-sm border-none text-xs md:text-sm">
              <Wallet className="mr-2 h-4 w-4" />
              Manage Funds
            </Button>
            <Button onClick={handleOpenScanner} className="flex-1 md:flex-none shadow-lg shadow-primary/20 font-bold text-xs md:text-sm">
              <CirclePlus className="mr-2 h-4 w-4" />
              Scan New Ticket
            </Button>
          </div>
        </div>

        {/* Real-Time Results */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-bold flex items-center gap-2">
              <Zap className="w-5 h-5 text-secondary" />
              Real-Time Results
            </h2>
          </div>
          <LiveResults />
        </section>

        {/* Analytics Overview */}
        <section className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          <div className="overflow-hidden">
            <TrendsChart />
          </div>
          <div className="hidden lg:block border-2 border-dashed border-primary/10 rounded-3xl p-4 bg-primary/5">
            <LotteryHeatmap />
          </div>
        </section>

        {/* Bottom Banner */}
        <section className="rounded-2xl md:rounded-[2.5rem] bg-gradient-to-br from-primary to-primary/80 p-6 md:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-md">
              <h3 className="text-xl md:text-2xl font-bold mb-2">Maximize Your Winning Odds</h3>
              <p className="text-sm text-white/80 mb-6">
                Use our AI-driven historical trend analysis to make informed decisions for your next draw.
              </p>
              <Button className="w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-white font-bold border-none shadow-lg px-8">
                Get Premium Analytics
              </Button>
            </div>
            <div className="flex gap-3 md:gap-4 w-full sm:w-auto">
              <div className="flex-1 bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-xl border border-white/20 text-center">
                <p className="text-2xl md:text-3xl font-bold mb-1">94%</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-white/70">Sync Rate</p>
              </div>
              <div className="flex-1 bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-xl border border-white/20 text-center">
                <p className="text-2xl md:text-3xl font-bold mb-1">2ms</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-white/70">Scan Time</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
        </section>

        {/* Security Footer Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-muted-foreground py-4 opacity-60">
          <div className="flex items-center gap-2 text-[10px] md:text-xs font-medium uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            256-bit Encrypted
          </div>
          <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full" />
          <div className="flex items-center gap-2 text-[10px] md:text-xs font-medium uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" />
            Verified Statistics
          </div>
        </div>
      </div>
    </AppShell>
  )
}
