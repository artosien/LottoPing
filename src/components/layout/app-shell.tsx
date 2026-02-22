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
  X,
  ArrowUp,
  Tv,
  Info,
  BrainCircuit,
  Sparkles,
  ShieldAlert,
  Mail
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetClose, SheetDescription } from "@/components/ui/sheet"
import { 
  Dialog, 
  DialogContent, 
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"
import { LotteryHeatmap } from "@/components/analytics/heatmap"
import { SmartPickGenerator } from "@/components/generator/smart-pick-generator"
import { TicketScanner } from "@/components/scanner/ticket-scanner"
import { UserBehaviorDashboard } from "@/components/analytics/user-behavior-dashboard"
import { TicketList } from "@/components/tickets/ticket-list"
import { DrawAlerts } from "@/components/alerts/draw-alerts"
import { LiveBroadcast } from "@/components/live/live-broadcast"
import { AnimatedBanner } from "@/components/layout/animated-banner"
import { AboutContent } from "@/components/about/about-content"
import { PrivacyContent } from "@/components/legal/privacy-content"
import { TermsContent } from "@/components/legal/terms-content"
import { ContactContent } from "@/components/contact/contact-content"

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Watch Live", href: "#live", icon: Tv, isLive: true },
  { name: "Scanner", href: "#scanner", icon: Scan, isScanner: true },
  { name: "Analytics", href: "#analytics", icon: BarChart3, isAnalytics: true },
  { name: "My Tickets", href: "#tickets", icon: Ticket, isTickets: true },
  { name: "Alerts", href: "#alerts", icon: Bell, isAlerts: true },
  { name: "Contact Us", href: "#contact", icon: Mail, isContact: true },
  { name: "About Us", href: "#about", icon: Info, isAbout: true },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isPwaInstallable, setIsPwaInstallable] = React.useState(false)
  const [isScannerOpen, setIsScannerOpen] = React.useState(false)
  const [isAnalyticsOpen, setIsAnalyticsOpen] = React.useState(false)
  const [isTicketsOpen, setIsTicketsOpen] = React.useState(false)
  const [isAlertsOpen, setIsAlertsOpen] = React.useState(false)
  const [isLiveOpen, setIsLiveOpen] = React.useState(false)
  const [isAboutOpen, setIsAboutOpen] = React.useState(false)
  const [isPrivacyOpen, setIsPrivacyOpen] = React.useState(false)
  const [isTermsOpen, setIsTermsOpen] = React.useState(false)
  const [isContactOpen, setIsContactOpen] = React.useState(false)
  const [showScrollTop, setShowScrollTop] = React.useState(false)

  React.useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e: any) => {
      e.preventDefault()
      setIsPwaInstallable(true)
    })

    const handleOpenScanner = () => setIsScannerOpen(true)
    const handleOpenAnalytics = () => setIsAnalyticsOpen(true)
    const handleOpenTickets = () => setIsTicketsOpen(true)
    const handleOpenAlerts = () => setIsAlertsOpen(true)
    const handleOpenLive = () => setIsLiveOpen(true)
    const handleOpenAbout = () => setIsAboutOpen(true)
    const handleOpenPrivacy = () => setIsPrivacyOpen(true)
    const handleOpenTerms = () => setIsTermsOpen(true)
    const handleOpenContact = () => setIsContactOpen(true)
    
    window.addEventListener('open-scanner', handleOpenScanner)
    window.addEventListener('open-analytics', handleOpenAnalytics)
    window.addEventListener('open-tickets', handleOpenTickets)
    window.addEventListener('open-alerts', handleOpenAlerts)
    window.addEventListener('open-live', handleOpenLive)
    window.addEventListener('open-about', handleOpenAbout)
    window.addEventListener('open-privacy', handleOpenPrivacy)
    window.addEventListener('open-terms', handleOpenTerms)
    window.addEventListener('open-contact', handleOpenContact)

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true)
      } else {
        setShowScrollTop(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('open-scanner', handleOpenScanner)
      window.removeEventListener('open-analytics', handleOpenAnalytics)
      window.removeEventListener('open-tickets', handleOpenTickets)
      window.removeEventListener('open-alerts', handleOpenAlerts)
      window.removeEventListener('open-live', handleOpenLive)
      window.removeEventListener('open-about', handleOpenAbout)
      window.removeEventListener('open-privacy', handleOpenPrivacy)
      window.removeEventListener('open-terms', handleOpenTerms)
      window.removeEventListener('open-contact', handleOpenContact)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card border-r">
      <div className="p-6">
        <div className="flex items-center gap-3 font-headline font-black text-2xl text-primary">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/30">L</div>
          <span>Lottoping</span>
        </div>
      </div>
      <ScrollArea className="flex-1 px-4">
        <nav className="space-y-1.5 py-4">
          {navItems.map((item) => {
            const isActive = (item.isScanner && isScannerOpen) || 
                           (item.isAnalytics && isAnalyticsOpen) || 
                           (item.isTickets && isTicketsOpen) ||
                           (item.isAlerts && isAlertsOpen) ||
                           (item.isLive && isLiveOpen) ||
                           (item.isAbout && isAboutOpen) ||
                           (item.isContact && isContactOpen) ||
                           (pathname === item.href && !item.isScanner && !item.isAnalytics && !item.isTickets && !item.isAlerts && !item.isLive && !item.isAbout && !item.isContact)

            const handleClick = () => {
              if (item.isScanner) setIsScannerOpen(true)
              else if (item.isAnalytics) setIsAnalyticsOpen(true)
              else if (item.isTickets) setIsTicketsOpen(true)
              else if (item.isAlerts) setIsAlertsOpen(true)
              else if (item.isLive) setIsLiveOpen(true)
              else if (item.isAbout) setIsAboutOpen(true)
              else if (item.isContact) setIsContactOpen(true)
            }

            if (item.isScanner || item.isAnalytics || item.isTickets || item.isAlerts || item.isLive || item.isAbout || item.isContact) {
              return (
                <button 
                  key={item.name} 
                  onClick={handleClick}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all text-left group relative",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02]" 
                      : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                  {item.name}
                  {item.isLive && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  )}
                </button>
              )
            }
            return (
              <Link key={item.name} href={item.href}>
                <span className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all group",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02]" 
                    : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                )}>
                  <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                  {item.name}
                  {isActive && <ChevronRight className="ml-auto w-4 h-4 opacity-70" />}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Power Tools Section */}
        <div className="mt-6 pt-6 border-t border-dashed border-muted">
          <div className="px-4 mb-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <Wrench className="w-3 h-3" />
              Power Tools
            </h3>
          </div>
          <div className="px-2 space-y-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full flex flex-col items-start gap-1.5 p-5 h-auto bg-primary/5 border-primary/20 hover:bg-primary/10 hover:border-primary/40 group transition-all text-left rounded-[2rem] relative overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full">
                    <p className="text-[9px] font-black text-primary uppercase tracking-tight flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                      Frequency Studio
                    </p>
                    <Maximize2 className="w-3.5 h-3.5 text-primary group-hover:scale-125 transition-transform" />
                  </div>
                  <p className="text-base font-black text-foreground mt-1 tracking-tight">Pattern Heatmap</p>
                  <p className="text-[10px] text-muted-foreground italic leading-tight mt-1 max-w-[150px]">
                    Launch advanced analysis for deeper pattern insights.
                  </p>
                  <div className="absolute bottom-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                    <BarChart3 className="w-14 h-14" />
                  </div>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] w-[1400px] p-0 border-none bg-transparent shadow-none overflow-hidden h-[90vh]">
                <DialogHeader className="sr-only">
                  <DialogTitle>Pattern Heatmap Studio</DialogTitle>
                  <DialogDescription>
                    Analyze lottery number frequencies and trends with interactive heatmaps.
                  </DialogDescription>
                </DialogHeader>
                <div className="bg-background rounded-[3rem] overflow-hidden border-4 border-primary/10 shadow-2xl h-full">
                  <LotteryHeatmap />
                </div>
              </DialogContent>
            </Dialog>

            <Sheet>
              <SheetTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full flex flex-col items-start gap-1.5 p-5 h-auto bg-secondary/5 border-secondary/20 hover:bg-secondary/10 hover:border-secondary/40 group transition-all text-left rounded-[2rem] relative overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full">
                    <p className="text-[9px] font-black text-secondary uppercase tracking-tight flex items-center gap-2">
                      <Sparkles className="w-3 h-3 animate-spin-slow" />
                      AI Generator
                    </p>
                    <Maximize2 className="w-3.5 h-3.5 text-secondary group-hover:scale-125 transition-transform" />
                  </div>
                  <p className="text-base font-black text-foreground mt-1 tracking-tight">Smart Pick Studio</p>
                  <p className="text-[10px] text-muted-foreground italic leading-tight mt-1 max-w-[150px]">
                    Generate weighted numbers using pattern intelligence.
                  </p>
                  <div className="absolute bottom-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity text-secondary">
                    <BrainCircuit className="w-14 h-14" />
                  </div>
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-secondary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none">
                <SheetHeader className="sr-only">
                  <SheetTitle>Smart Pick Studio</SheetTitle>
                  <SheetDescription>
                    AI-powered number generator based on historical data.
                  </SheetDescription>
                </SheetHeader>
                <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
                <ScrollArea className="h-full">
                  <div className="p-4 md:p-10 max-w-5xl mx-auto">
                    <SmartPickGenerator />
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </ScrollArea>
      <div className="p-4 border-t mt-auto space-y-3">
        {isPwaInstallable && (
          <Button variant="outline" className="w-full h-11 gap-2 text-xs border-dashed rounded-xl font-bold" onClick={() => {}}>
            <Download className="w-4 h-4" />
            Install Web App
          </Button>
        )}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-muted cursor-pointer transition-colors group">
          <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          Settings
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 shadow-2xl">
        <SidebarContent />
      </aside>

      <main className="flex-1 md:pl-64 flex flex-col min-h-screen w-full">
        <AnimatedBanner />

        <header className="md:hidden flex items-center justify-between p-4 bg-card border-b sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/90">
          <div className="flex items-center gap-2.5 font-headline font-black text-xl text-primary">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm shadow-md shadow-primary/20">L</div>
            <span>Lottoping</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 relative" onClick={() => setIsLiveOpen(true)}>
              <Tv className="w-5 h-5 text-primary" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-red-500 animate-pulse border-2 border-white" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                  <Menu className="w-6 h-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[280px] border-r-2 border-primary/10">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation Menu</SheetTitle>
                  <SheetDescription>Main navigation and tools for mobile users.</SheetDescription>
                </SheetHeader>
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
        </header>

        <div className="flex-1 p-3 md:p-8 max-w-7xl mx-auto w-full">
          {children}

          <footer className="mt-20 pt-12 pb-12 border-t border-primary/5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-3 font-headline font-black text-2xl text-primary">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">L</div>
                  <span>Lottoping</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto md:mx-0">
                  Professional lottery insights, real-time results, and historical trend analysis in one sleek package.
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary">Quick Links</h4>
                <nav className="flex flex-col gap-2">
                  <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
                  <button onClick={() => setIsContactOpen(true)} className="text-sm text-muted-foreground hover:text-primary transition-colors text-center md:text-left">Contact Us</button>
                  <button onClick={() => setIsAboutOpen(true)} className="text-sm text-muted-foreground hover:text-primary transition-colors text-center md:text-left">About Us</button>
                  <button onClick={() => setIsAboutOpen(true)} className="text-sm text-muted-foreground hover:text-primary transition-colors text-center md:text-left">Feedback</button>
                  <button onClick={() => setIsAlertsOpen(true)} className="text-sm text-muted-foreground hover:text-primary transition-colors text-center md:text-left">Notification Settings</button>
                </nav>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary">Community</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Join thousands of users tracking their winning numbers. Play responsibly and verify all results with official outlets.
                </p>
                <div className="flex justify-center md:justify-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-all">
                    <Tv className="w-4 h-4" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-all">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 p-6 rounded-[2rem] bg-muted/30 border border-primary/5 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <ShieldAlert className="w-4 h-4" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em]">Legal Disclaimer</h4>
              </div>
              <p className="text-[10px] md:text-[11px] text-muted-foreground/80 leading-relaxed italic text-center md:text-left">
                <strong>Notice:</strong> LottoPing is an independent platform and is not affiliated with, associated with, endorsed by, or in any way officially connected to the Philippine Charity Sweepstakes Office (PCSO). All lottery results provided are for informational purposes only. While we strive for accuracy, users are strictly advised to verify their tickets at an official lottery outlet or via the official governing body before taking action. LottoPing is not liable for any financial losses or damages resulting from technical errors or inaccuracies. Play responsibly.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-dashed border-primary/5 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                © {new Date().getFullYear()} LottoPing Studio. Not affiliated with PCSO.
              </p>
              <div className="flex gap-6">
                <button onClick={() => setIsTermsOpen(true)} className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 hover:text-primary transition-colors">Terms</button>
                <button onClick={() => setIsPrivacyOpen(true)} className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 hover:text-primary transition-colors">Privacy</button>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-[0_15px_30px_-5px_rgba(103,58,183,0.3)] animate-in fade-in slide-in-from-bottom-8 transition-all hover:scale-110 active:scale-95 bg-primary backdrop-blur-sm border-2 border-white/20 text-white"
          size="icon"
        >
          <ArrowUp className="w-7 h-7" />
        </Button>
      )}

      <Sheet open={isLiveOpen} onOpenChange={setIsLiveOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Live Broadcast</SheetTitle>
            <SheetDescription>Watch official PCSO draws live.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-4 md:p-10 max-w-5xl mx-auto">
              <LiveBroadcast />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isScannerOpen} onOpenChange={setIsScannerOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Ticket Scanner</SheetTitle>
            <SheetDescription>Scan and verify your physical tickets.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-4 md:p-10">
              <TicketScanner onClose={() => setIsScannerOpen(false)} />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isAlertsOpen} onOpenChange={setIsAlertsOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[80vh] sm:h-[75vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[3.5rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Draw Alerts</SheetTitle>
            <SheetDescription>Configure and view your draw notifications.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-6 md:p-12 max-w-3xl mx-auto">
              <DrawAlerts />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isAboutOpen} onOpenChange={setIsAboutOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>About LottoPing</SheetTitle>
            <SheetDescription>Learn more about our mission and disclaimers.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-6 md:p-12">
              <AboutContent />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isPrivacyOpen} onOpenChange={setIsPrivacyOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Privacy Policy</SheetTitle>
            <SheetDescription>How we handle and protect your data.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-6 md:p-12">
              <PrivacyContent />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isTermsOpen} onOpenChange={setIsTermsOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Terms of Use</SheetTitle>
            <SheetDescription>Terms and conditions for using our services.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-6 md:p-12">
              <TermsContent />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Contact Us Slide-up Sheet */}
      <Sheet open={isContactOpen} onOpenChange={setIsContactOpen}>
        <SheetContent 
          side="bottom" 
          className="h-[92vh] sm:h-[88vh] p-0 border-t-2 border-primary/20 rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Contact Support</SheetTitle>
            <SheetDescription>Get in touch with our support team.</SheetDescription>
          </SheetHeader>
          <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mt-4 mb-2" />
          <ScrollArea className="h-full">
            <div className="p-6 md:p-12">
              <ContactContent />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isAnalyticsOpen} onOpenChange={setIsAnalyticsOpen}>
        <SheetContent 
          side="right" 
          className="w-full sm:max-w-xl p-0 border-l-2 border-primary/10 shadow-2xl overflow-hidden focus:outline-none"
        >
          <div className="h-full flex flex-col bg-white">
            <div className="p-6 border-b flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary rounded-xl shadow-lg">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <SheetTitle className="text-xl font-black text-primary tracking-tight">Behavioral Insights</SheetTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsAnalyticsOpen(false)} className="rounded-full h-10 w-10">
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

      <Sheet open={isTicketsOpen} onOpenChange={setIsTicketsOpen}>
        <SheetContent 
          side="right" 
          className="w-full sm:max-w-xl p-0 border-l-2 border-primary/10 shadow-2xl overflow-hidden focus:outline-none"
        >
          <div className="h-full flex flex-col bg-white">
            <div className="p-6 border-b flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary rounded-xl shadow-lg">
                  <Ticket className="w-5 h-5 text-white" />
                </div>
                <SheetTitle className="text-xl font-black text-primary tracking-tight">Entry Wallet</SheetTitle>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsTicketsOpen(false)} className="rounded-full h-10 w-10">
                <X className="w-5 h-5" />
              </Button>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-primary tracking-tight">Draw Entries</h2>
                  <p className="text-muted-foreground text-sm">Review your historical numbers and status.</p>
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