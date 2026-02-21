
"use client"

import * as React from "react"
import { 
  LayoutDashboard, 
  Scan, 
  BarChart3, 
  Ticket, 
  Bell, 
  Settings, 
  Menu,
  ChevronRight,
  Download,
  Wrench,
  Maximize2,
  X
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { 
  Dialog, 
  DialogContent, 
  DialogTrigger
} from "@/components/ui/dialog"
import { LotteryHeatmap } from "@/components/analytics/heatmap"
import { TicketScanner } from "@/components/scanner/ticket-scanner"
import { UserBehaviorDashboard } from "@/components/analytics/user-behavior-dashboard"
import { TicketList } from "@/components/tickets/ticket-list"
import { DrawAlerts } from "@/components/alerts/draw-alerts"

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Scanner", href: "#scanner", icon: Scan, isScanner: true },
  { name: "Analytics", href: "#analytics", icon: BarChart3, isAnalytics: true },
  { name: "My Tickets", href: "#tickets", icon: Ticket, isTickets: true },
  { name: "Alerts", href: "#alerts", icon: Bell, isAlerts: true },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isPwaInstallable, setIsPwaInstallable] = React.useState(false)
  const [isScannerOpen, setIsScannerOpen] = React.useState(false)
  const [isAnalyticsOpen, setIsAnalyticsOpen] = React.useState(false)
  const [isTicketsOpen, setIsTicketsOpen] = React.useState(false)
  const [isAlertsOpen, setIsAlertsOpen] = React.useState(false)

  React.useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e: any) => {
      e.preventDefault()
      setIsPwaInstallable(true)
    })

    const handleOpenScanner = () => setIsScannerOpen(true)
    const handleOpenAnalytics = () => setIsAnalyticsOpen(true)
    const handleOpenTickets = () => setIsTicketsOpen(true)
    const handleOpenAlerts = () => setIsAlertsOpen(true)
    
    window.addEventListener('open-scanner', handleOpenScanner)
    window.addEventListener('open-analytics', handleOpenAnalytics)
    window.addEventListener('open-tickets', handleOpenTickets)
    window.addEventListener('open-alerts', handleOpenAlerts)
    
    return () => {
      window.removeEventListener('open-scanner', handleOpenScanner)
      window.removeEventListener('open-analytics', handleOpenAnalytics)
      window.removeEventListener('open-tickets', handleOpenTickets)
      window.removeEventListener('open-alerts', handleOpenAlerts)
    }
  }, [])

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card border-r">
      <div className="p-6">
        <div className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">L</div>
          <span>Lottoping</span>
        </div>
      </div>
      <ScrollArea className="flex-1 px-4">
        <nav className="space-y-2 py-4">
          {navItems.map((item) => {
            const isActive = (item.isScanner && isScannerOpen) || 
                           (item.isAnalytics && isAnalyticsOpen) || 
                           (item.isTickets && isTicketsOpen) ||
                           (item.isAlerts && isAlertsOpen) ||
                           (pathname === item.href && !item.isScanner && !item.isAnalytics && !item.isTickets && !item.isAlerts)

            const handleClick = () => {
              if (item.isScanner) setIsScannerOpen(true)
              else if (item.isAnalytics) setIsAnalyticsOpen(true)
              else if (item.isTickets) setIsTicketsOpen(true)
              else if (item.isAlerts) setIsAlertsOpen(true)
            }

            if (item.isScanner || item.isAnalytics || item.isTickets || item.isAlerts) {
              return (
                <button 
                  key={item.name} 
                  onClick={handleClick}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </button>
              )
            }
            return (
              <Link key={item.name} href={item.href}>
                <span className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-[1.02]" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}>
                  <item.icon className="w-5 h-5" />
                  {item.name}
                  {isActive && <ChevronRight className="ml-auto w-4 h-4 opacity-70" />}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Tools Section */}
        <div className="mt-6 pt-6 border-t border-dashed border-muted">
          <div className="px-4 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Wrench className="w-3 h-3" />
              Power Tools
            </h3>
          </div>
          <div className="px-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full flex flex-col items-start gap-1 p-5 h-auto bg-primary/5 border-primary/20 hover:bg-primary/10 hover:border-primary/40 group transition-all text-left rounded-2xl relative overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full">
                    <p className="text-[10px] font-bold text-primary uppercase tracking-tight flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                      Frequency Studio
                    </p>
                    <Maximize2 className="w-3 h-3 text-primary group-hover:scale-125 transition-transform" />
                  </div>
                  <p className="text-sm font-black text-foreground mt-1 tracking-tight">Heatmap Analyzer</p>
                  <p className="text-[9px] text-muted-foreground italic leading-tight mt-1 max-w-[140px]">
                    Launch the full-screen analysis window for deeper insights.
                  </p>
                  <div className="absolute bottom-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                    <BarChart3 className="w-12 h-12" />
                  </div>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] w-[1400px] p-0 border-none bg-transparent shadow-none overflow-hidden h-[90vh]">
                <div className="bg-background rounded-[3rem] overflow-hidden border-4 border-primary/10 shadow-2xl h-full">
                  <LotteryHeatmap />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </ScrollArea>
      <div className="p-4 border-t mt-auto space-y-4">
        {isPwaInstallable && (
          <Button variant="outline" className="w-full gap-2 text-xs border-dashed rounded-xl" onClick={() => {}}>
            <Download className="w-4 h-4" />
            Install Web App
          </Button>
        )}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted cursor-pointer transition-colors">
          <Settings className="w-5 h-5" />
          Settings
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-card border-b sticky top-0 z-40">
          <div className="flex items-center gap-2 font-headline font-bold text-xl text-primary">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white text-xs">L</div>
            <span>Lottoping</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setIsAlertsOpen(true)}>
              <Bell className="w-5 h-5 text-primary" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
        </header>

        {/* Page Area */}
        <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>

      {/* Global Slide-up Scanner Sheet */}
      <Sheet open={isScannerOpen} onOpenChange={setIsScannerOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[85vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] overflow-hidden focus:outline-none"
        >
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-3 mb-1" />
          <ScrollArea className="h-full">
            <div className="p-4 md:p-8">
              <TicketScanner onClose={() => setIsScannerOpen(false)} />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Global Slide-up Alerts Sheet */}
      <Sheet open={isAlertsOpen} onOpenChange={setIsAlertsOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[80vh] sm:h-[70vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] overflow-hidden focus:outline-none"
        >
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-3 mb-1" />
          <ScrollArea className="h-full">
            <div className="p-6 md:p-10 max-w-3xl mx-auto">
              <DrawAlerts />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Global Slide-in Analytics Sheet */}
      <Sheet open={isAnalyticsOpen} onOpenChange={setIsAnalyticsOpen}>
        <SheetContent 
          side="right" 
          className="w-full sm:max-w-xl p-0 border-l-2 border-primary/10 shadow-2xl overflow-hidden focus:outline-none"
        >
          <div className="h-full flex flex-col bg-white">
            <div className="p-6 border-b flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg shadow-md">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <SheetTitle className="text-xl font-bold text-primary">Analytics Dashboard</SheetTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsAnalyticsOpen(false)} className="rounded-full">
                <X className="w-5 h-5" />
              </Button>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-6">
                <UserBehaviorDashboard />
              </div>
            </ScrollArea>
          </div>
        </SheetContent>
      </Sheet>

      {/* Global Slide-in Tickets Sheet */}
      <Sheet open={isTicketsOpen} onOpenChange={setIsTicketsOpen}>
        <SheetContent 
          side="right" 
          className="w-full sm:max-w-xl p-0 border-l-2 border-primary/10 shadow-2xl overflow-hidden focus:outline-none"
        >
          <div className="h-full flex flex-col bg-white">
            <div className="p-6 border-b flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg shadow-md">
                  <Ticket className="w-5 h-5 text-white" />
                </div>
                <SheetTitle className="text-xl font-bold text-primary">My Tickets</SheetTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsTicketsOpen(false)} className="rounded-full">
                <X className="w-5 h-5" />
              </Button>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-primary tracking-tight">Entry History</h2>
                  <p className="text-muted-foreground text-sm">Previous numbers you've played.</p>
                </div>
                <TicketList />
              </div>
            </ScrollArea>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
