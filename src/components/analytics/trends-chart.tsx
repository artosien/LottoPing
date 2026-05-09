"use client";

import * as React from "react";
import { TrendingUp, Maximize2, Info } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Area,
  AreaChart,
  Tooltip,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

const chartData = [
  { month: "Jan", ultra: 186, grand: 80, mega: 45 },
  { month: "Feb", ultra: 305, grand: 200, mega: 55 },
  { month: "Mar", ultra: 237, grand: 120, mega: 78 },
  { month: "Apr", ultra: 73, grand: 190, mega: 110 },
  { month: "May", ultra: 209, grand: 130, mega: 95 },
  { month: "Jun", ultra: 412, grand: 140, mega: 85 },
];

const chartConfig = {
  ultra: {
    label: "6/58 Ultra Lotto",
    color: "hsl(var(--primary))",
  },
  grand: {
    label: "6/55 Grand Lotto",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig;

export function TrendsChart() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Card className="border-none shadow-sm h-[500px] flex items-center justify-center rounded-[2.5rem]">
        <div className="flex flex-col items-center gap-4 text-primary animate-pulse">
          <TrendingUp className="w-12 h-12" />
          <p className="font-black text-xs uppercase tracking-[0.3em]">
            Loading Analytics Feed...
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-none shadow-sm rounded-[2.5rem] bg-card dark:bg-white/5 flex flex-col h-full min-h-[500px]">
      <CardHeader className="p-8">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-black text-primary tracking-tight">
              Jackpot Growth Studio
            </CardTitle>
            <CardDescription className="text-sm font-medium">
              Historical trends for major PCSO games.
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className="h-8 rounded-full border-primary/20 text-primary font-black text-[9px] uppercase tracking-widest"
          >
            <Info className="w-3 h-3 mr-1.5" /> Interactive
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 md:px-8">
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <AreaChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 10, bottom: 10 }}
          >
            <defs>
              <linearGradient id="colorUltra" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorGrand" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(var(--secondary))"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--secondary))"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              opacity={0.1}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              fontSize={10}
              fontFamily="Inter"
              fontWeight="bold"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              fontSize={10}
              fontFamily="Inter"
              fontWeight="bold"
              tickFormatter={(value) => `₱${value}M`}
            />
            <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
            <Area
              type="monotone"
              dataKey="ultra"
              stroke="hsl(var(--primary))"
              strokeWidth={4}
              fillOpacity={1}
              fill="url(#colorUltra)"
              activeDot={{ r: 8, strokeWidth: 0, fill: "hsl(var(--primary))" }}
            />
            <Area
              type="monotone"
              dataKey="grand"
              stroke="hsl(var(--secondary))"
              strokeWidth={4}
              fillOpacity={1}
              fill="url(#colorGrand)"
              activeDot={{
                r: 8,
                strokeWidth: 0,
                fill: "hsl(var(--secondary))",
              }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="p-8 pt-0 border-t border-dashed border-primary/10 mt-4">
        <div className="flex w-full items-start gap-4 text-sm mt-6">
          <div className="p-3 bg-secondary/10 rounded-lg">
            <TrendingUp className="h-6 w-6 text-secondary" />
          </div>
          <div className="grid gap-1">
            <div className="flex items-center gap-2 font-bold leading-none text-primary uppercase text-xs tracking-tight">
              Jackpots trending up by 5.2% this month
            </div>
            <div className="text-[10px] leading-none text-muted-foreground font-medium italic">
              Confidence Score: 94.2% based on previous 24 months.
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
