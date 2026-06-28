"use client"

import { AppShell } from "@/components/layout/app-shell"
import { UserBehaviorDashboard } from "@/components/analytics/user-behavior-dashboard"
import { Button } from "@/components/ui/button"
import { BarChart3, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/">
            <Button aria-label="Go back to home" variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Advanced Analytics</h1>
        </div>
        
        <div className="p-6 rounded-2xl bg-white shadow-sm border border-primary/5">
          <UserBehaviorDashboard />
        </div>
      </div>
    </AppShell>
  )
}
