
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
  Wrench
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { MiniHeatmap } from "@/components/analytics/mini-heatmap"

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Ticket Scanner", href: "/scanner", icon: Scan },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "My Tickets", href: "/tickets", icon: Ticket },
  { name: "Alerts", href: "/alerts", icon: Bell },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isPwaInstallable, setIsPwaInstallable] = React.useState(false)

  React.useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e: any) => {
      e.preventDefault()
      setIsPwaInstallable(true)
    })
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
          {navItems.map((item) => (
            <Link key={item.name} href={item.href}>
              <span className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                pathname === item.href 
                  ? "bg-primary text-primary-foreground shadow-lg" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}>
                <item.icon className="w-5 h-5" />
                {item.name}
                {pathname === item.href && <ChevronRight className="ml-auto w-4 h-4 opacity-70" />}
              </span>
            </Link>
          ))}
        </nav>

        {/* Tools Section */}
        <div className="mt-6 pt-6 border-t border-dashed border-muted">
          <div className="px-4 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Wrench className="w-3 h-3" />
              Tools
            </h3>
          </div>
          <div className="px-2">
            <div className="bg-muted/30 rounded-xl p-3 border border-muted/50">
              <p className="text-[10px] font-bold text-muted-foreground mb-3 flex items-center gap-2 uppercase tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                Frequency Heatmap
              </p>
              <MiniHeatmap />
              <p className="text-[9px] text-muted-foreground mt-3 italic leading-tight">
                Live visualization of historical draw patterns.
              </p>
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="p-4 border-t mt-auto space-y-4">
        {isPwaInstallable && (
          <Button variant="outline" className="w-full gap-2 text-xs border-dashed" onClick={() => {}}>
            <Download className="w-4 h-4" />
            Install Web App
          </Button>
        )}
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted cursor-pointer">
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
        </header>

        {/* Page Area */}
        <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  )
}
