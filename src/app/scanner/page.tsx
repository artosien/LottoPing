
import { AppShell } from "@/components/layout/app-shell"
import { TicketScanner } from "@/components/scanner/ticket-scanner"
import { Card, CardContent } from "@/components/ui/card"
import { Info, ShieldCheck, Zap } from "lucide-react"

export default function ScannerPage() {
  return (
    <AppShell>
      <div className="space-y-8 pb-12">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary">Ticket Wallet</h1>
          <p className="text-muted-foreground">
            Scan physical tickets to get instant notifications and check winners automatically.
          </p>
        </div>

        <TicketScanner />

        <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
          <Card className="border-none shadow-md bg-white">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-secondary" />
              </div>
              <h3 className="font-bold text-sm">Instant Sync</h3>
              <p className="text-xs text-muted-foreground">Scanned tickets appear on all devices instantly.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md bg-white">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-sm">Safe Storage</h3>
              <p className="text-xs text-muted-foreground">Cloud storage for all your lottery history.</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-md bg-white">
            <CardContent className="pt-6 flex flex-col items-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <Info className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-sm">Winner Alerts</h3>
              <p className="text-xs text-muted-foreground">Get notified immediately when results are out.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
