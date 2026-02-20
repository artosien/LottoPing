
"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function LotteryHeatmap() {
  // Mock data for number frequencies
  const numbers = Array.from({ length: 49 }, (_, i) => ({
    num: i + 1,
    frequency: Math.floor(Math.random() * 100),
  }))

  const maxFreq = Math.max(...numbers.map(n => n.frequency))

  const getColor = (freq: number) => {
    const ratio = freq / maxFreq
    if (ratio > 0.8) return "bg-primary"
    if (ratio > 0.6) return "bg-primary/80"
    if (ratio > 0.4) return "bg-primary/60"
    if (ratio > 0.2) return "bg-primary/40"
    return "bg-primary/10"
  }

  const getTextColor = (freq: number) => {
    const ratio = freq / maxFreq
    return ratio > 0.5 ? "text-white" : "text-primary"
  }

  return (
    <Card className="border-none shadow-lg bg-white overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Number Heatmap</CardTitle>
            <CardDescription>Frequency analysis of the last 100 draws</CardDescription>
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-primary/10" />
              <span className="text-[10px] text-muted-foreground font-medium">Rare</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-[10px] text-muted-foreground font-medium">Frequent</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-7 lg:grid-cols-10 gap-2">
            {numbers.map((item) => (
              <Tooltip key={item.num}>
                <TooltipTrigger asChild>
                  <div 
                    className={cn(
                      "aspect-square rounded flex items-center justify-center font-bold text-sm cursor-help transition-all duration-300 hover:scale-110 shadow-sm",
                      getColor(item.frequency),
                      getTextColor(item.frequency)
                    )}
                  >
                    {item.num}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-bold">Number {item.num}</p>
                  <p className="text-xs">Drawn {item.frequency} times</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ')
}
