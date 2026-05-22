"use client";

import * as React from "react";
import { Bell, Clock, Zap, Settings2, Check, BellRing } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const MOCK_ALERTS = [
  {
    id: 1,
    type: "jackpot",
    title: "Jackpot Alert: ₱120.5M",
    description:
      "Ultra Lotto 6/58 has reached a new record high for this month! Time to place your bets.",
    time: "10 mins ago",
    isNew: true,
    icon: Zap,
    color: "text-secondary bg-secondary/10",
  },
  {
    id: 2,
    type: "result",
    title: "6/55 Draw Results",
    description:
      "Grand Lotto 6/55 winning numbers are out: 3 - 11 - 28 - 33 - 41 - 54. Check your tickets.",
    time: "2 hours ago",
    isNew: false,
    icon: Check,
    color: "text-green-500 bg-green-500/10",
  },
  {
    id: 3,
    type: "reminder",
    title: "1 Hour Until Draw",
    description:
      "Super Lotto 6/49 draw starts in 60 minutes. Your saved numbers haven't been submitted yet.",
    time: "5 hours ago",
    isNew: false,
    icon: BellRing,
    color: "text-primary bg-primary/10",
  },
];

export function DrawAlerts() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-primary tracking-tight">
            Draw Notifications
          </h2>
          <p className="text-muted-foreground text-sm">
            Stay updated with real-time lotto results and jackpots.
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full hover:bg-primary/5 transition-colors"
        >
          <Settings2 className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>

      {/* Alert Categories */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Bell className="w-3 h-3" />
          Recent Activity
        </h3>
        <div className="grid gap-3">
          {MOCK_ALERTS.map((alert) => (
            <Card
              key={alert.id}
              className="border-none shadow-sm hover:shadow-md transition-all group bg-white overflow-hidden rounded-2xl"
            >
              <CardContent className="p-4 flex gap-4">
                <div
                  className={`p-3 rounded-2xl h-fit shrink-0 ${alert.color}`}
                >
                  <alert.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-foreground">
                      {alert.title}
                    </p>
                    {alert.isNew && (
                      <Badge className="bg-secondary text-white border-none text-[8px] h-4 px-1.5 uppercase font-black tracking-tighter">
                        New
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed italic line-clamp-2">
                    "{alert.description}"
                  </p>
                  <p className="text-[10px] text-muted-foreground font-medium flex items-center gap-1 pt-1 opacity-60">
                    <Clock className="w-2.5 h-2.5" />
                    {alert.time}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Alert Preferences */}
      <div className="space-y-4 pt-4 border-t border-dashed">
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground">
          Notification Settings
        </h3>
        <div className="space-y-2">
          {[
            {
              label: "High Jackpot Alerts",
              desc: "Notify when any jackpot exceeds ₱50M",
            },
            {
              label: "Draw Result Updates",
              desc: "Get winning numbers as soon as they are drawn",
            },
            {
              label: "Betting Reminders",
              desc: "Gentle nudges before draws close",
            },
          ].map((setting, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-transparent hover:border-primary/10 transition-all"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-primary">
                  {setting.label}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {setting.desc}
                </p>
              </div>
              <Switch
                defaultChecked={i < 2}
                className="data-[state=checked]:bg-secondary"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="text-center p-6 bg-muted/20 rounded-3xl border-2 border-dashed border-muted/50">
        <Bell className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
        <p className="text-xs text-muted-foreground">
          You are currently subscribed to 2 draw types.
        </p>
      </div>
    </div>
  );
}
