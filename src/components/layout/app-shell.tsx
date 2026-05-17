"use client";

import * as React from "react";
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
  Mail,
  Zap,
  Flame,
  Search,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { LotteryHeatmap } from "@/components/analytics/heatmap";
import { SmartPickGenerator } from "@/components/generator/smart-pick-generator";
import { TicketScanner } from "@/components/scanner/ticket-scanner";
import { UserBehaviorDashboard } from "@/components/analytics/user-behavior-dashboard";
import { TicketList } from "@/components/tickets/ticket-list";
import { DrawAlerts } from "@/components/alerts/draw-alerts";
import { LiveBroadcast } from "@/components/live/live-broadcast";
import { AnimatedBanner } from "@/components/layout/animated-banner";
import { AboutContent } from "@/components/about/about-content";
import { PrivacyContent } from "@/components/legal/privacy-content";
import { TermsContent } from "@/components/legal/terms-content";
import { ContactContent } from "@/components/contact/contact-content";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Watch Live", href: "#live", icon: Tv, isLive: true },
  { name: "Scanner", href: "#scanner", icon: Scan, isScanner: true },
  { name: "Analytics", href: "#analytics", icon: BarChart3, isAnalytics: true },
  { name: "My Tickets", href: "#tickets", icon: Ticket, isTickets: true },
  { name: "Alerts", href: "#alerts", icon: Bell, isAlerts: true },
  { name: "Contact Us", href: "#contact", icon: Mail, isContact: true },
  { name: "About Us", href: "#about", icon: Info, isAbout: true },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isScannerOpen, setIsScannerOpen] = React.useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = React.useState(false);
  const [isTicketsOpen, setIsTicketsOpen] = React.useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = React.useState(false);
  const [isLiveOpen, setIsLiveOpen] = React.useState(false);
  const [isAboutOpen, setIsAboutOpen] = React.useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = React.useState(false);
  const [isTermsOpen, setIsTermsOpen] = React.useState(false);
  const [isContactOpen, setIsContactOpen] = React.useState(false);
  const [lastUpdated, setLastUpdated] = React.useState("");

  React.useEffect(() => {
    setLastUpdated(new Date().toLocaleString());

    const handleOpenScanner = () => setIsScannerOpen(true);
    const handleOpenAnalytics = () => setIsAnalyticsOpen(true);
    const handleOpenTickets = () => setIsTicketsOpen(true);
    const handleOpenAlerts = () => setIsAlertsOpen(true);
    const handleOpenLive = () => setIsLiveOpen(true);

    window.addEventListener("open-scanner", handleOpenScanner);
    window.addEventListener("open-analytics", handleOpenAnalytics);
    window.addEventListener("open-tickets", handleOpenTickets);
    window.addEventListener("open-alerts", handleOpenAlerts);
    window.addEventListener("open-live", handleOpenLive);

    return () => {
      window.removeEventListener("open-scanner", handleOpenScanner);
      window.removeEventListener("open-analytics", handleOpenAnalytics);
      window.removeEventListener("open-tickets", handleOpenTickets);
      window.removeEventListener("open-alerts", handleOpenAlerts);
      window.removeEventListener("open-live", handleOpenLive);
    };
  }, []);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card border-r dark:border-white/5">
      <div className="p-6">
        <div className="flex items-center gap-3 font-headline font-black text-2xl text-primary">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm shadow-primary/30">
            L
          </div>
          <span>Lottoping</span>
        </div>
      </div>
      <ScrollArea className="flex-1 px-4">
        <nav className="space-y-1.5 py-4">
          {navItems.map((item) => {
            const isActive =
              (item.isScanner && isScannerOpen) ||
              (item.isAnalytics && isAnalyticsOpen) ||
              (item.isTickets && isTicketsOpen) ||
              (item.isAlerts && isAlertsOpen) ||
              (item.isLive && isLiveOpen) ||
              (pathname === item.href &&
                !item.isScanner &&
                !item.isAnalytics &&
                !item.isTickets &&
                !item.isAlerts &&
                !item.isLive);

            const handleClick = () => {
              if (item.isScanner) setIsScannerOpen(true);
              else if (item.isAnalytics) setIsAnalyticsOpen(true);
              else if (item.isTickets) setIsTicketsOpen(true);
              else if (item.isAlerts) setIsAlertsOpen(true);
              else if (item.isLive) setIsLiveOpen(true);
              else if (item.isAbout) setIsAboutOpen(true);
              else if (item.isContact) setIsContactOpen(true);
            };

            return (
              <button
                key={item.name}
                onClick={item.href.startsWith("/") ? undefined : handleClick}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all text-left group relative",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 scale-[1.02]"
                    : "text-muted-foreground hover:bg-primary/5 hover:text-primary",
                )}
              >
                <item.icon
                  className={cn(
                    "w-5 h-5",
                    isActive
                      ? "text-white"
                      : "text-muted-foreground group-hover:text-primary",
                  )}
                />
                {item.name}
                {item.isLive && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 pt-6 border-t border-dashed border-muted dark:border-white/10">
          <div className="px-4 mb-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <Wrench className="w-3 h-3" />
              Professional Suite
            </h3>
          </div>
          <div className="px-2 space-y-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full flex flex-col items-start gap-1.5 p-5 h-auto bg-primary/5 border-primary/20 hover:bg-primary/10 hover:border-primary/40 group transition-all text-left rounded-xl relative overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full">
                    <p className="text-[9px] font-black text-primary uppercase tracking-tight flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                      Frequency Studio
                    </p>
                    <Maximize2 className="w-3.5 h-3.5 text-primary group-hover:scale-125 transition-transform" />
                  </div>
                  <p className="text-base font-black text-foreground mt-1 tracking-tight">
                    Pattern Heatmap
                  </p>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] w-[1400px] p-0 border-none bg-transparent shadow-none overflow-hidden h-[90vh]">
                <DialogHeader className="sr-only">
                  <DialogTitle>Pattern Heatmap Studio</DialogTitle>
                  <DialogDescription>
                    Advanced statistical number tracking.
                  </DialogDescription>
                </DialogHeader>
                <div className="bg-background rounded-xl overflow-hidden border-4 border-primary/10 shadow-sm h-full">
                  <LotteryHeatmap />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </ScrollArea>
      <div className="p-4 border-t dark:border-white/10 mt-auto">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-muted cursor-pointer transition-colors group">
          <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          Settings
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 shadow-sm">
        <SidebarContent />
      </aside>

      <main className="flex-1 md:pl-64 flex flex-col min-h-screen w-full">
        <AnimatedBanner />

        <header className="md:hidden flex items-center justify-between p-4 bg-card border-b dark:border-white/5 sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/90 dark:bg-black/90">
          <div className="flex items-center gap-2.5 font-headline font-black text-xl text-primary">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm shadow-sm shadow-primary/20">
              L
            </div>
            <span>Lottoping</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-10 w-10 relative"
              onClick={() => setIsAlertsOpen(true)}
            >
              <Bell className="w-5 h-5 text-primary" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary border-2 border-white dark:border-black" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full h-10 w-10"
                >
                  <Menu className="w-6 h-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="p-0 w-[280px] border-r-2 border-primary/10"
              >
                <SheetHeader className="sr-only">
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <SidebarContent />
              </SheetContent>
            </Sheet>
          </div>
        </header>

        <div className="flex-1 p-3 md:p-8 max-w-7xl mx-auto w-full pb-32 md:pb-8">
          {children}

          <footer className="mt-20 pt-12 pb-12 border-t border-primary/5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-3 font-headline font-black text-2xl text-primary">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                    L
                  </div>
                  <span>Lottoping</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto md:mx-0">
                  Professional lottery insights and real-time results studio.
                </p>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary/40">
                  Last Updated: {lastUpdated}
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary">
                  Legal & Source
                </h4>
                <nav className="flex flex-col gap-2">
                  <button
                    onClick={() => setIsTermsOpen(true)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Terms of Use
                  </button>
                  <button
                    onClick={() => setIsPrivacyOpen(true)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </button>
                  <p className="text-[10px] text-muted-foreground/60 italic mt-2">
                    Data sourced from PCSO Official Results
                  </p>
                </nav>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary">
                  Notifications
                </h4>
                <Button
                  onClick={() => setIsAlertsOpen(true)}
                  className="rounded-full h-12 px-8 bg-secondary text-white font-black text-[10px] uppercase tracking-widest"
                >
                  <Bell className="w-4 h-4 mr-2" /> Enable Alerts
                </Button>
              </div>
            </div>

            <div className="mt-16 p-8 rounded-xl bg-muted/30 dark:bg-white/5 border border-primary/5 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <ShieldAlert className="w-4 h-4" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em]">
                  Official Legal Disclaimer
                </h4>
              </div>
              <p className="text-[10px] md:text-[11px] text-muted-foreground/80 leading-relaxed italic text-center md:text-left">
                LottoPing is an independent platform and is NOT affiliated with
                the Philippine Charity Sweepstakes Office (PCSO). All results
                provided are for informational purposes only. Users MUST verify
                tickets at official outlets before taking action. LottoPing is
                not liable for any financial losses. Play responsibly.
              </p>
            </div>
          </footer>
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-24 bg-background border shadow-sm z-50 px-6 flex items-center justify-between rounded-t-[2.5rem] border-t-2 border-primary/10 pb-4">
        {[
          {
            icon: LayoutDashboard,
            href: "/",
            label: "Home",
            action: () => (window.location.href = "/"),
          },
          { icon: Tv, action: () => setIsLiveOpen(true), label: "Live" },
          {
            isCenter: true,
            icon: Scan,
            action: () => setIsScannerOpen(true),
            label: "Scan",
          },
          {
            icon: Ticket,
            action: () => setIsTicketsOpen(true),
            label: "Wallet",
          },
          {
            icon: Search,
            action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
            label: "Search",
          },
        ].map((item, i) =>
          item.isCenter ? (
            <button
              key={i}
              onClick={item.action}
              className="flex flex-col items-center justify-center -mt-12 bg-primary w-16 h-16 rounded-full border-4 border-white dark:border-black shadow-sm transition-transform active:scale-90"
            >
              <item.icon className="w-8 h-8 text-white" />
            </button>
          ) : (
            <button
              key={i}
              onClick={item.action}
              className="flex flex-col items-center gap-1 group"
            >
              <item.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-[9px] font-black uppercase tracking-tighter text-muted-foreground group-hover:text-primary">
                {item.label}
              </span>
            </button>
          ),
        )}
      </nav>

      {/* Slide-up Sheets (Consistent experience) */}
      <Sheet open={isLiveOpen} onOpenChange={setIsLiveOpen}>
        <SheetContent
          side="bottom"
          className="h-[92vh] p-0 border-t-2 border-primary/20 rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Live Broadcast</SheetTitle>
          </SheetHeader>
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
          className="h-[92vh] p-0 border-t-2 border-primary/20 rounded-t-[4rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Scanner</SheetTitle>
          </SheetHeader>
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
          className="h-[80vh] p-0 border-t-2 border-primary/20 rounded-t-[3.5rem] overflow-hidden focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Alerts</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-full">
            <div className="p-6 md:p-12 max-w-3xl mx-auto">
              <DrawAlerts />
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isTicketsOpen} onOpenChange={setIsTicketsOpen}>
        <SheetContent
          side="right"
          className="w-full sm:max-w-xl p-0 border-l-2 border-primary/10 shadow-sm overflow-hidden focus:outline-none"
        >
          <div className="h-full flex flex-col bg-card">
            <div className="p-6 border-b flex items-center justify-between bg-primary/5">
              <SheetTitle className="text-xl font-black text-primary">
                Entry Wallet
              </SheetTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsTicketsOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <ScrollArea className="flex-1 p-6">
              <TicketList />
            </ScrollArea>
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={isPrivacyOpen} onOpenChange={setIsPrivacyOpen}>
        <SheetContent
          side="bottom"
          className="h-[92vh] p-0 border-t-2 border-primary/20 rounded-t-[4rem] focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Privacy Policy</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-full p-8">
            <PrivacyContent />
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <Sheet open={isTermsOpen} onOpenChange={setIsTermsOpen}>
        <SheetContent
          side="bottom"
          className="h-[92vh] p-0 border-t-2 border-primary/20 rounded-t-[4rem] focus:outline-none"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Terms of Use</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-full p-8">
            <TermsContent />
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  );
}
