"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { AboutContent } from "@/components/about/about-content";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto pt-4">
        <Link href="/">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full gap-2 text-muted-foreground hover:text-primary mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Button>
        </Link>
        <AboutContent />
      </div>
    </AppShell>
  );
}
