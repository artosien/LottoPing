
"use client"

import * as React from "react"
import { Search, Filter, ArrowRight, CheckCircle2, Clock, Ticket } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const SAVED_TICKETS = [
  { id: "PB-9421", game: "Ultra Lotto 6/58", numbers: [8, 15, 22, 39, 45], bonus: 52, status: "Verified", date: "Oct 24, 2023" },
  { id: "MM-3829", game: "Grand Lotto 6/55", numbers: [3, 11, 28, 33, 41], bonus: 54, status: "Pending", date: "Oct 25, 2023" },
  { id: "EM-2210", game: "Super Lotto 6/49", numbers: [5, 12, 21, 30, 38], bonus: 44, status: "Verified", date: "Oct 22, 2023" },
]

export function TicketList() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-10 bg-white border-none shadow-sm h-12 rounded-xl text-sm" placeholder="Search entries..." />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 bg-white border-none shadow-sm h-12 rounded-xl text-xs font-bold uppercase tracking-wider">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
          <Button className="flex-2 shadow-lg shadow-primary/20 font-black h-12 rounded-xl text-xs uppercase tracking-widest">
            <Ticket className="mr-2 h-4 w-4" />
            New Entry
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {SAVED_TICKETS.map((ticket) => (
          <Card key={ticket.id} className="border-none shadow-sm hover:shadow-md transition-all group bg-white overflow-hidden rounded-[2rem]">
            <CardContent className="p-0">
              <div className="flex flex-col">
                <div className="w-full bg-primary/5 p-4 flex justify-between items-center border-b border-primary/5">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.15em]">{ticket.game}</p>
                    <p className="text-[10px] font-medium text-muted-foreground">{ticket.id} • {ticket.date}</p>
                  </div>
                  {ticket.status === "Verified" ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none text-[9px] font-bold px-2 py-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5 mr-1" /> Verified
                    </Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none text-[9px] font-bold px-2 py-0.5">
                      <Clock className="w-2.5 h-2.5 mr-1" /> Pending
                    </Badge>
                  )}
                </div>
                <div className="p-4 md:p-6">
                  <div className="flex flex-wrap gap-2 mb-6 justify-center sm:justify-start">
                    {ticket.numbers.map((n, i) => (
                      <div 
                        key={i} 
                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm relative overflow-hidden bg-white text-primary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.15),inset_2px_2px_5px_rgba(255,255,255,1),0_6px_12px_-3px_rgba(0,0,0,0.1)]"
                      >
                        <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/60 rounded-full blur-[1px]" />
                        <span className="relative z-10">{n}</span>
                      </div>
                    ))}
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white relative overflow-hidden bg-secondary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.3),inset_2px_2px_5px_rgba(255,255,255,0.4),0_6px_12px_-3px_rgba(0,0,0,0.2)]"
                    >
                      <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/30 rounded-full blur-[1px]" />
                      <span className="relative z-10">{ticket.bonus}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full text-[10px] text-primary font-black uppercase tracking-widest hover:bg-primary/5 border border-primary/10 rounded-2xl py-6 transition-all">
                    Ticket Details <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center py-10 border-2 border-dashed border-muted rounded-[2.5rem] bg-muted/20">
        <Ticket className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">End of entries</p>
      </div>
    </div>
  )
}
