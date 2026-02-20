
"use client"

import * as React from "react"
import { RefreshCw, Zap, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const INITIAL_RESULTS = [
  { id: 1, name: "Powerball", nextDraw: "Today, 10:00 PM", jackpot: "$420M", numbers: [12, 24, 33, 41, 58], bonus: 16 },
  { id: 2, name: "Mega Millions", nextDraw: "Tomorrow", jackpot: "$150M", numbers: [5, 18, 29, 44, 61], bonus: 4 },
  { id: 3, name: "EuroMillions", nextDraw: "Friday", jackpot: "€80M", numbers: [2, 14, 27, 33, 45], bonus: 7 },
]

export function LiveResults() {
  const [results, setResults] = React.useState(INITIAL_RESULTS)
  const [isUpdating, setIsUpdating] = React.useState(false)

  // Simulate real-time updates
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsUpdating(true)
      setTimeout(() => {
        setResults(prev => prev.map(res => ({
          ...res,
          numbers: res.numbers.map(n => Math.floor(Math.random() * 60) + 1).sort((a,b) => a-b)
        })))
        setIsUpdating(false)
      }, 1000)
    }, 15000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {results.map((lottery) => (
        <Card key={lottery.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 bg-primary/5">
            <div>
              <CardTitle className="text-lg font-bold text-primary">{lottery.name}</CardTitle>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Zap className="w-3 h-3 text-secondary" />
                Next Draw: {lottery.nextDraw}
              </p>
            </div>
            <Badge variant="secondary" className="font-bold text-sm py-1 px-3">
              {lottery.jackpot}
            </Badge>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {lottery.numbers.map((num, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-10 h-10 rounded-full border-2 border-primary/20 flex items-center justify-center font-bold text-lg transition-all",
                    isUpdating ? "animate-bounce" : "bg-card text-foreground group-hover:border-primary"
                  )}
                >
                  {num}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-lg text-white shadow-lg">
                {lottery.bonus}
              </div>
            </div>
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-dashed">
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                <RefreshCw className={cn("w-3 h-3", isUpdating && "animate-spin")} />
                Live update
              </div>
              <Button variant="ghost" size="sm" className="text-xs text-primary font-bold hover:bg-primary/10">
                View Trends <TrendingUp className="ml-2 w-3 h-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
