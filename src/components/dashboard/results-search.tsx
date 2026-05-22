"use client";

import * as React from "react";
import {
  Search,
  Filter,
  Calendar as CalendarIcon,
  Hash,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { DateRange } from "react-day-picker";

const LOTTO_GAMES = [
  { id: "all", name: "All Games" },
  { id: "642", name: "Lotto 6/42" },
  { id: "645", name: "Mega Lotto 6/45" },
  { id: "649", name: "Super Lotto 6/49" },
  { id: "655", name: "Grand Lotto 6/55" },
  { id: "658", name: "Ultra Lotto 6/58" },
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function ResultsSearch() {
  const [date, setDate] = React.useState<DateRange | undefined>();

  return (
    <div className="w-full bg-white rounded-xl p-4 md:p-6 shadow-sm border border-primary/5 space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="flex flex-col lg:flex-row items-center gap-4">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-12 h-14 rounded-2xl bg-muted/30 border-none shadow-inner text-sm font-medium focus-visible:ring-primary/20"
            placeholder="Search draw results (e.g. 6/58 numbers...)"
          />
        </div>

        <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
          {/* Quick Filter: Game Type */}
          <Select defaultValue="all">
            <SelectTrigger className="w-full sm:w-[180px] h-14 rounded-2xl bg-muted/30 border-none shadow-inner font-bold text-xs uppercase tracking-widest text-primary focus:ring-primary/20">
              <SelectValue placeholder="Game Type" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-primary/10">
              {LOTTO_GAMES.map((game) => (
                <SelectItem
                  key={game.id}
                  value={game.id}
                  className="rounded-xl font-bold py-3"
                >
                  {game.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button className="w-full sm:w-auto h-14 px-10 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-[0.2em] shadow-sm shadow-primary/20 transition-all active:scale-95">
            Search Results
          </Button>
        </div>
      </div>

      {/* Advanced Filters Row */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-dashed border-primary/10">
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground mr-2">
          <Filter className="w-3.5 h-3.5 text-primary" />
          Refine Search
        </div>

        {/* Month Selector */}
        <Select>
          <SelectTrigger className="w-full sm:w-[140px] h-10 rounded-xl bg-white border-primary/10 text-[10px] font-bold uppercase tracking-widest hover:border-primary/30 transition-colors">
            <SelectValue placeholder="Select Month" />
          </SelectTrigger>
          <SelectContent className="rounded-2xl border-primary/10">
            {MONTHS.map((month) => (
              <SelectItem
                key={month}
                value={month.toLowerCase()}
                className="rounded-xl font-bold"
              >
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date Range Picker */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "w-full sm:w-[260px] justify-start text-left h-10 rounded-xl bg-white border-primary/10 text-[10px] font-bold uppercase tracking-widest hover:bg-primary/5 transition-all",
                !date && "text-muted-foreground",
              )}
            >
              <CalendarIcon className="mr-2.5 h-4 w-4 text-primary" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, "LLL dd, y")} -{" "}
                    {format(date.to, "LLL dd, y")}
                  </>
                ) : (
                  format(date.from, "LLL dd, y")
                )
              ) : (
                <span>Filter by Date Range</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0 rounded-3xl shadow-sm border-primary/10 overflow-hidden"
            align="start"
          >
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2}
              className="rounded-3xl"
            />
          </PopoverContent>
        </Popover>

        {/* Draw ID Input */}
        <div className="relative w-full sm:w-auto">
          <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-primary/60" />
          <Input
            className="w-full sm:w-[130px] h-10 pl-9 rounded-xl bg-white border-primary/10 text-[10px] font-bold uppercase tracking-widest placeholder:text-muted-foreground/40 hover:border-primary/30 transition-colors"
            placeholder="Draw ID"
          />
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setDate(undefined);
          }}
          className="ml-auto w-full sm:w-auto text-[9px] font-black uppercase tracking-widest text-primary/60 hover:text-primary hover:bg-primary/5 transition-colors"
        >
          <RefreshCw className="w-3 h-3 mr-2" />
          Reset All
        </Button>
      </div>
    </div>
  );
}
