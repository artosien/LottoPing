"use client";

import { AppShell } from "@/components/layout/app-shell";
import { TicketList } from "@/components/tickets/ticket-list";
import { Button } from "@/components/ui/button";
import { Ticket, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TicketsPage() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-8 pb-12">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">
              Ticket Wallet
            </h1>
            <p className="text-muted-foreground">
              Manage all your digital and physical entries.
            </p>
          </div>
        </div>

        <div className="p-1 rounded-xl">
          <TicketList />
        </div>
      </div>
    </AppShell>
  );
}
