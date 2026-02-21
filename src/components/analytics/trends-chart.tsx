
"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "Jan", powerball: 186, euro: 80 },
  { month: "Feb", powerball: 305, euro: 200 },
  { month: "Mar", powerball: 237, euro: 120 },
  { month: "Apr", powerball: 73, euro: 190 },
  { month: "May", powerball: 209, euro: 130 },
  { month: "Jun", powerball: 214, euro: 140 },
]

const chartConfig = {
  powerball: {
    label: "Powerball Jackpot (M)",
    color: "hsl(var(--primary))",
  },
  euro: {
    label: "EuroMillions (M)",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function TrendsChart() {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Card className="border-none shadow-lg h-[400px] flex items-center justify-center">
        <div className="text-muted-foreground animate-pulse">Loading Trends...</div>
      </Card>
    )
  }

  return (
    <Card className="border-none shadow-lg">
      <CardHeader>
        <CardTitle>Jackpot Trends</CardTitle>
        <CardDescription>Historical jackpot growth over the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `₱${value}M`}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Line
              dataKey="powerball"
              type="monotone"
              stroke="var(--color-powerball)"
              strokeWidth={3}
              dot={{ fill: "var(--color-powerball)" }}
              activeDot={{ r: 6 }}
            />
            <Line
              dataKey="euro"
              type="monotone"
              stroke="var(--color-euro)"
              strokeWidth={3}
              dot={{ fill: "var(--color-euro)" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              Jackpots trending up by 5.2% this month <TrendingUp className="h-4 w-4 text-secondary" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              Showing historical data for major global lotteries
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
