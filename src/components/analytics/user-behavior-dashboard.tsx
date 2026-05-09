"use client";

import * as React from "react";
import {
  TrendingUp,
  History,
  Target,
  BrainCircuit,
  Calendar,
  Zap,
  Award,
} from "lucide-react";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const SCAN_DATA = [
  { day: "Mon", count: 4 },
  { day: "Tue", count: 7 },
  { day: "Wed", count: 3 },
  { day: "Thu", count: 8 },
  { day: "Fri", count: 12 },
  { day: "Sat", count: 5 },
  { day: "Sun", count: 9 },
];

const GAME_PREFERENCES = [
  { name: "6/58", value: 45, color: "hsl(var(--primary))" },
  { name: "6/55", value: 30, color: "hsl(var(--secondary))" },
  { name: "6/49", value: 25, color: "hsl(var(--accent))" },
];

export function UserBehaviorDashboard() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-8 pb-20">
      {/* Header Summary */}
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-primary tracking-tight">
          Behavioral Insights
        </h2>
        <p className="text-muted-foreground text-sm">
          Your lotto habits analyzed by Lottoping AI.
        </p>
      </div>

      {/* Streak & Score */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-none shadow-sm bg-primary/5">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <Zap className="w-6 h-6 text-secondary mb-2" />
            <p className="text-2xl font-black text-primary">12</p>
            <p className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">
              Scan Streak
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-primary/5">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <Award className="w-6 h-6 text-primary mb-2" />
            <p className="text-2xl font-black text-primary">84</p>
            <p className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">
              Lotto Score
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Scan Activity Chart */}
      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Scan Consistency
            </CardTitle>
            <Badge variant="outline" className="text-[9px] h-5">
              Weekly
            </Badge>
          </div>
          <CardDescription className="text-[11px]">
            Tickets scanned in the last 7 days
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[200px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SCAN_DATA}>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                opacity={0.2}
              />
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                fontSize={10}
                tickMargin={10}
              />
              <YAxis hide />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {SCAN_DATA.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.count > 10
                        ? "hsl(var(--secondary))"
                        : "hsl(var(--primary))"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Game Preferences */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Target className="w-3 h-3" />
          Preferred Lotto Games
        </h3>
        <div className="space-y-4">
          {GAME_PREFERENCES.map((game) => (
            <div key={game.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{game.name} Lotto</span>
                <span>{game.value}%</span>
              </div>
              <Progress value={game.value} className="h-1.5" />
            </div>
          ))}
        </div>
      </div>

      {/* Habits & Recommendations */}
      <Card className="border-none shadow-sm bg-gradient-to-br from-primary to-indigo-900 text-white relative overflow-hidden">
        <CardHeader>
          <div className="flex items-center gap-2 text-secondary mb-1">
            <BrainCircuit className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              AI Strategy
            </span>
          </div>
          <CardTitle className="text-lg">Smart Play Habit</CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <p className="text-xs text-white/80 leading-relaxed">
            Your scanning data suggests you prefer high-jackpot draws over
            high-probability ones.
            <strong> Strategic Tip:</strong> Diversifying with a"Super Lotto
            6/49" entry twice a week could statistically increase your overall
            winning frequency by 14%.
          </p>
        </CardContent>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
      </Card>

      {/* History Log */}
      <div className="space-y-4 pb-8">
        <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <History className="w-3 h-3" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[
            { action: "Scanned 6/58 Ticket", time: "2 hours ago", win: false },
            { action: "Verified 6/55 Entry", time: "Yesterday", win: true },
            {
              action: "Viewed Frequency Heatmap",
              time: "2 days ago",
              win: null,
            },
          ].map((log, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-primary/5"
            >
              <div className="flex flex-col">
                <span className="text-xs font-bold">{log.action}</span>
                <span className="text-[10px] text-muted-foreground">
                  {log.time}
                </span>
              </div>
              {log.win === true && (
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none text-[9px]">
                  Potential Win
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
