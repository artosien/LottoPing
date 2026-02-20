
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Ticket, Search, Filter, ArrowRight, CheckCircle2, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"

const SAVED_TICKETS = [
  { id: "PB-9421", game: "Powerball", numbers: [12, 24, 33, 41, 58], bonus: 16, status: "Verified", date: "Oct 24, 2023" },
  { id: "MM-3829", game: "Mega Millions", numbers: [5, 18, 29, 44, 61], bonus: 4, status: "Pending", date: "Oct 25, 2023" },
  { id: "EM-2210", game: "EuroMillions", numbers: [2, 14, 27, 33, 45], bonus: 7, status: "Verified", date: "Oct 22, 2023" },
]

export default function TicketsPage() {
  return (
    <AppShell>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Ticket Wallet</h1>
            <p className="text-muted-foreground">Manage and track all your physical and digital entries.</p>
          </div>
          <Button className="shadow-lg shadow-primary/20 font-bold">
            <Ticket className="mr-2 h-4 w-4" />
            Add Entry
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-10 bg-white border-none shadow-sm" placeholder="Search by game or ID..." />
          </div>
          <Button variant="outline" className="bg-white border-none shadow-sm">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        <div className="grid gap-4">
          {SAVED_TICKETS.map((ticket) => (
            <Card key={ticket.id} className="border-none shadow-sm hover:shadow-md transition-all group bg-white overflow-hidden">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row items-center md:items-stretch">
                  <div className="w-full md:w-48 bg-primary/5 p-6 flex flex-col justify-center items-center md:items-start border-b md:border-b-0 md:border-r">
                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">{ticket.game}</p>
                    <p className="text-sm font-medium text-muted-foreground">{ticket.id}</p>
                  </div>
                  <div className="flex-1 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                      {ticket.numbers.map((n, i) => (
                        <div 
                          key={i} 
                          className="w-10 h-10 rounded-full flex items-center justify-center font-bold relative overflow-hidden bg-white text-primary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.15),inset_2px_2px_5px_rgba(255,255,255,1),0_4px_6px_-1px_rgba(0,0,0,0.1)]"
                        >
                          <div className="absolute top-[15%] left-[20%] w-[30%] h-[20%] bg-white/60 rounded-full blur-[0.5px]" />
                          <span className="relative z-10">{n}</span>
                        </div>
                      ))}
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white relative overflow-hidden bg-secondary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.3),inset_2px_2px_5px_rgba(255,255,255,0.4),0_4px_6px_-1px_rgba(0,0,0,0.2)]"
                      >
                        <div className="absolute top-[15%] left-[20%] w-[30%] h-[20%] bg-white/30 rounded-full blur-[0.5px]" />
                        <span className="relative z-10">{ticket.bonus}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center md:text-right">
                        <p className="text-xs text-muted-foreground mb-1">Status</p>
                        {ticket.status === "Verified" ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                            <CheckCircle2 className="w-3 h-3 mr-1" /> Verified
                          </Badge>
                        ) : (
                          <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none">
                            <Clock className="w-3 h-3 mr-1" /> Pending
                          </Badge>
                        )}
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-full text-primary hover:bg-primary/10">
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State Mockup */}
        <div className="text-center py-12 border-2 border-dashed rounded-2xl bg-muted/30">
          <Ticket className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <p className="text-muted-foreground font-medium">No more tickets to display</p>
          <Button variant="link" className="text-primary mt-2">View Archive</Button>
        </div>
      </div>
    </AppShell>
  )
}
