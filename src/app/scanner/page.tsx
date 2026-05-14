"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Scan } from "lucide-react";
import { useEffect } from "react";

export default function ScannerPlaceholderPage() {
  // If a user navigates directly to this URL, trigger the scanner drawer on the home page
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("open-scanner"));
  }, []);

  return (
    <AppShell>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
          <Scan className="w-10 h-10 text-primary" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-primary">
            Scanner Initializing...
          </h1>
          <p className="text-muted-foreground max-w-xs mx-auto">
            The scanner tool is sliding up. If it doesn't appear, click the
            button below.
          </p>
        </div>
        <Button
          onClick={() => window.dispatchEvent(new CustomEvent("open-scanner"))}
          className="shadow-sm"
        >
          Open Scanner Manually
        </Button>
      </div>
    </AppShell>
  );
}
