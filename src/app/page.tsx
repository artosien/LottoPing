"use client";

import { AppShell } from "@/components/layout/app-shell";
import { LiveResults } from "@/components/dashboard/live-results";
import { ResultsSearch } from "@/components/dashboard/results-search";
import { TrendsChart } from "@/components/analytics/trends-chart";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ContactForm } from "@/components/contact/contact-form";
import {
  CirclePlus,
  ShieldCheck,
  Zap,
  TrendingUp,
  Radio,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Clock,
  Scan,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const handleOpenScanner = () => {
    window.dispatchEvent(new CustomEvent("open-scanner"));
  };

  const handleOpenLive = () => {
    window.dispatchEvent(new CustomEvent("open-live"));
  };

  const heroImage = PlaceHolderImages.find((img) => img.id === "lottery-hero");

  return (
    <AppShell>
      <div className="space-y-6 md:space-y-10 pb-20">
        {/* Premium Redesigned Hero Section */}
        {heroImage && (
          <div className="relative w-full aspect-[16/9] md:aspect-[3/1] rounded-xl md:rounded-xl overflow-hidden shadow-sm border-4 border-white/20 dark:border-white/5 bg-muted group">
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover transition-transform [transition-duration:20000ms] group-hover:scale-125"
              priority
              data-ai-hint={heroImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-8 md:p-14">
              <div className="max-w-2xl space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-secondary animate-pulse shadow-sm" />
                  <p className="text-secondary font-black text-xs uppercase tracking-[0.4em] drop-shadow-sm">
                    Professional Studio Feed
                  </p>
                </div>
                <h2 className="text-white text-3xl md:text-6xl font-black tracking-tighter drop-shadow-sm leading-[0.9]">
                  Real-Time <br />
                  <span className="text-secondary">PCSO Analytics</span>
                </h2>
                <div className="pt-4 flex flex-wrap gap-4">
                  <Button
                    onClick={handleOpenScanner}
                    className="h-14 px-10 rounded-xl bg-white text-primary hover:bg-white/90 font-black text-xs uppercase tracking-widest shadow-sm transition-all hover:scale-105 active:scale-95"
                  >
                    <Scan className="mr-2 h-5 w-5" />
                    Scan My Ticket
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleOpenLive}
                    className="h-14 px-10 rounded-xl border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 font-black text-xs uppercase tracking-widest"
                  >
                    <Radio className="mr-2 h-5 w-5 animate-pulse" />
                    Watch Studio Live
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Draw Countdown Feature (New) */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { game: "6/58", time: "05:12:04", label: "Ultra Lotto" },
            { game: "6/55", time: "Today 9PM", label: "Grand Lotto" },
            { game: "6/49", time: "Tomorrow", label: "Super Lotto" },
            { game: "6/45", time: "In 2 Days", label: "Mega Lotto" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 bg-background border shadow-sm rounded-xl space-y-1 text-center border-primary/5"
            >
              <p className="text-[10px] font-black uppercase tracking-widest text-primary/60">
                {item.label}
              </p>
              <p className="text-lg font-black text-primary">{item.game}</p>
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-muted-foreground">
                <Clock className="w-3 h-3" /> {item.time}
              </div>
            </div>
          ))}
        </section>

        {/* Results Search Studio */}
        <div className="relative z-10 -mt-10 md:-mt-16 px-2">
          <ResultsSearch />
        </div>

        {/* Real-Time Results Section with Enhanced Visuals */}
        <section className="space-y-6 pt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
            <div>
              <h2 className="text-2xl font-black flex items-center gap-3 text-foreground tracking-tight">
                <Trophy className="w-6 h-6 text-secondary fill-secondary/20" />
                Latest Draw Results
              </h2>
              <p className="text-xs text-muted-foreground font-medium">
                Verified data from official PCSO feeds.
              </p>
            </div>
          </div>
          <LiveResults />
        </section>

        {/* Premium Upgrade (Repositioned & Redesigned) */}
        <section className="rounded-xl bg-primary p-10 md:p-16 text-white shadow-sm relative overflow-hidden group">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
            <div className="max-w-lg space-y-6">
              <Badge className="bg-secondary text-white border-none px-4 py-1.5 font-black text-[10px] tracking-[0.2em] uppercase">
                Premium Studio
              </Badge>
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter leading-none">
                Maximize Your Winning Odds
              </h3>
              <p className="text-sm md:text-lg text-white/70 leading-relaxed font-medium">
                Unlock AI-driven historical trend analysis and real-time
                frequency heatmaps for your next draw.
              </p>
              <Button className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-black text-xs uppercase tracking-[0.2em] shadow-sm px-12 h-16 rounded-xl">
                Start Free Trial{" "}
                <Sparkles className="ml-2 w-5 h-5 text-secondary" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full sm:w-auto">
              {[
                { label: "Sync Rate", value: "99.9%" },
                { label: "AI Accuracy", value: "94.2%" },
                { label: "Data Depth", icon: TrendingUp },
                { label: "Cloud Backup", icon: ShieldCheck },
              ].map((stat, i) =>
                stat.value ? (
                  <div
                    key={i}
                    className="bg-white/10 backdrop-blur-xl p-8 rounded-xl border border-white/20 text-center"
                  >
                    <p className="text-3xl font-black mb-1">{stat.value}</p>
                    <p className="text-[9px] uppercase font-black tracking-widest text-white/50">
                      {stat.label}
                    </p>
                  </div>
                ) : (
                  <div
                    key={i}
                    className="bg-white/5 p-8 rounded-xl flex items-center justify-center"
                  >
                    <stat.icon className="w-10 h-10 text-white/20" />
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px] group-hover:bg-secondary/20 transition-all duration-1000" />
        </section>

        {/* Improved Analytics Overview */}
        <section className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          <TrendsChart />
          <div className="flex flex-col justify-center p-8 bg-background border shadow-sm rounded-xl border-primary/10 space-y-6">
            <div className="p-4 bg-primary/10 rounded-xl w-fit">
              <Zap className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-primary tracking-tight uppercase">
                Frequency Intelligence
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Discover which numbers are overdue for a draw using our
                professional Pattern Heatmap Studio. Analyzed over 365 days of
                draw data.
              </p>
            </div>
            <Button
              className="rounded-xl bg-primary text-white font-black text-xs tracking-widest uppercase hover:bg-primary/90 shadow-sm shadow-primary/20 h-14 w-full"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-analytics"))
              }
            >
              Open Pattern Studio <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>

        {/* Homepage Contact Form with FAQ (New Layout) */}
        <section className="pt-10">
          <div className="max-w-5xl mx-auto p-8 md:p-16 rounded-xl bg-background border shadow-sm border-primary/5">
            <div className="flex flex-col md:flex-row gap-16">
              <div className="md:w-1/2 space-y-10">
                <div className="space-y-4">
                  <Badge variant="secondary" className="px-4 py-1">
                    Help Center
                  </Badge>
                  <h2 className="text-4xl font-black text-primary tracking-tighter uppercase leading-tight">
                    Professional Support
                  </h2>
                  <p className="text-muted-foreground text-sm font-medium">
                    Have a technical question or need help with a scan? Our team
                    of analysts is ready to assist you.
                  </p>
                </div>

                {/* FAQ Snippets */}
                <div className="space-y-4 pt-4">
                  {[
                    "How accurate is the ticket scanner?",
                    "Can I track multiple lotto games?",
                    "Is my data stored securely?",
                  ].map((q, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 bg-primary/5 rounded-xl cursor-pointer hover:bg-primary/10 transition-all group"
                    >
                      <span className="text-xs font-bold text-primary">
                        {q}
                      </span>
                      <ArrowRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-dashed">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
                    <ShieldCheck className="w-4 h-4" /> 256-bit AES
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
                    <MessageSquare className="w-4 h-4" /> Live Response
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 bg-white dark:bg-white/5 p-8 rounded-xl shadow-sm shadow-primary/5 border border-primary/5">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Security Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-12 text-muted-foreground/60 py-8 opacity-50">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em]">
            <ShieldCheck className="w-4 h-4" /> Secure
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em]">
            <TrendingUp className="w-4 h-4" /> Verified
          </div>
        </div>
      </div>
    </AppShell>
  );
}
