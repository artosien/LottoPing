
import { AppShell } from "@/components/layout/app-shell"
import { LiveResults } from "@/components/dashboard/live-results"
import { LotteryHeatmap } from "@/components/analytics/heatmap"
import { TrendsChart } from "@/components/analytics/trends-chart"
import { Button } from "@/components/ui/button"
import { 
  CirclePlus, 
  ArrowRight, 
  Wallet, 
  ShieldCheck, 
  Zap,
  TrendingUp
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-8 pb-12">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Good Morning, Alexander</h1>
            <p className="text-muted-foreground mt-1">
              Your ticket dashboard is synced across 3 devices.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white shadow-sm border-none">
              <Wallet className="mr-2 h-4 w-4" />
              Manage Funds
            </Button>
            <Link href="/scanner">
              <Button className="shadow-lg shadow-primary/20 font-bold">
                <CirclePlus className="mr-2 h-4 w-4" />
                Scan New Ticket
              </Button>
            </Link>
          </div>
        </div>

        {/* Real-Time Results */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Zap className="w-5 h-5 text-secondary" />
              Real-Time Results
            </h2>
            <Button variant="link" className="text-primary font-bold">
              All Results <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
          <LiveResults />
        </section>

        {/* Analytics Overview */}
        <section className="grid gap-6 md:grid-cols-2">
          <LotteryHeatmap />
          <TrendsChart />
        </section>

        {/* Bottom Banner */}
        <section className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-8 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Maximize Your Winning Odds</h3>
              <p className="text-white/80 mb-6">
                Use our AI-driven historical trend analysis to make informed decisions for your next draw.
              </p>
              <Button className="bg-secondary hover:bg-secondary/90 text-white font-bold border-none shadow-lg px-8">
                Get Premium Analytics
              </Button>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 text-center">
                <p className="text-3xl font-bold mb-1">94%</p>
                <p className="text-xs uppercase font-bold tracking-widest text-white/70">Sync Rate</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 text-center">
                <p className="text-3xl font-bold mb-1">2ms</p>
                <p className="text-xs uppercase font-bold tracking-widest text-white/70">Scan Time</p>
              </div>
            </div>
          </div>
          {/* Abstract blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
        </section>

        {/* Security Footer Info */}
        <div className="flex items-center justify-center gap-6 text-muted-foreground py-4 opacity-60">
          <div className="flex items-center gap-2 text-xs font-medium">
            <ShieldCheck className="w-4 h-4" />
            256-bit Encrypted
          </div>
          <div className="flex items-center gap-2 text-xs font-medium">
            <TrendingUp className="w-4 h-4" />
            Verified Statistics
          </div>
        </div>
      </div>
    </AppShell>
  )
}
