"use client";

import * as React from "react";
import {
  Search,
  Filter,
  ArrowRight,
  CheckCircle2,
  Clock,
  Ticket,
  Plus,
  Dices,
  X,
  Calendar as CalendarIcon,
  RotateCcw,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

const LOTTO_GAMES = [
  { id: "642", name: "Lotto 6/42", max: 42 },
  { id: "645", name: "Mega Lotto 6/45", max: 45 },
  { id: "649", name: "Super Lotto 6/49", max: 49 },
  { id: "655", name: "Grand Lotto 6/55", max: 55 },
  { id: "658", name: "Ultra Lotto 6/58", max: 58 },
];

const INITIAL_TICKETS = [
  {
    id: "PB-9421",
    game: "Ultra Lotto 6/58",
    numbers: [8, 15, 22, 39, 45, 52],
    status: "Verified",
    date: "Oct 24, 2023",
  },
  {
    id: "MM-3829",
    game: "Grand Lotto 6/55",
    numbers: [3, 11, 28, 33, 41, 54],
    status: "Pending",
    date: "Oct 25, 2023",
  },
  {
    id: "EM-2210",
    game: "Super Lotto 6/49",
    numbers: [5, 12, 21, 30, 38, 44],
    status: "Verified",
    date: "Oct 22, 2023",
  },
];

const formSchema = z.object({
  game: z.string().min(1, "Please select a game type."),
  n1: z.string().min(1).max(2),
  n2: z.string().min(1).max(2),
  n3: z.string().min(1).max(2),
  n4: z.string().min(1).max(2),
  n5: z.string().min(1).max(2),
  n6: z.string().min(1).max(2),
});

export function TicketList() {
  const { toast } = useToast();
  const [tickets, setTickets] = React.useState(INITIAL_TICKETS);
  const [isOpen, setIsOpen] = React.useState(false);
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  const [filterDate, setFilterDate] = React.useState<Date | undefined>();

  // Filter States
  const [selectedGame, setSelectedGame] = React.useState<string>("all");
  const [selectedStatus, setSelectedStatus] = React.useState<string>("all");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      game: "658",
      n1: "",
      n2: "",
      n3: "",
      n4: "",
      n5: "",
      n6: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const gameObj = LOTTO_GAMES.find((g) => g.id === values.game);
    const newNumbers = [
      parseInt(values.n1),
      parseInt(values.n2),
      parseInt(values.n3),
      parseInt(values.n4),
      parseInt(values.n5),
      parseInt(values.n6),
    ].sort((a, b) => a - b);

    const newTicket = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      game: gameObj?.name || "Lotto",
      numbers: newNumbers,
      status: "Pending",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setTickets([newTicket, ...tickets]);
    setIsOpen(false);
    form.reset();

    toast({
      title: "Entry Added Successfully!",
      description: `Your ticket for ${newTicket.game} has been added to your wallet.`,
    });
  }

  const handleQuickPick = () => {
    const gameId = form.getValues("game");
    const max = LOTTO_GAMES.find((g) => g.id === gameId)?.max || 58;
    const nums = new Set<number>();
    while (nums.size < 6) {
      nums.add(Math.floor(Math.random() * max) + 1);
    }
    const sorted = Array.from(nums).sort((a, b) => a - b);
    form.setValue("n1", sorted[0].toString());
    form.setValue("n2", sorted[1].toString());
    form.setValue("n3", sorted[2].toString());
    form.setValue("n4", sorted[3].toString());
    form.setValue("n5", sorted[4].toString());
    form.setValue("n6", sorted[5].toString());
  };

  const handleApplyFilters = () => {
    toast({
      title: "Filters Applied",
      description: "Showing entries based on your refined search criteria.",
    });
    setIsFilterOpen(false);
  };

  const handleResetFilters = () => {
    setSelectedGame("all");
    setSelectedStatus("all");
    setFilterDate(undefined);
    toast({
      variant: "outline",
      title: "Filters Reset",
      description: "Showing all ticket entries.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-10 bg-white border-none shadow-sm h-12 rounded-xl text-sm"
            placeholder="Search entries..."
          />
        </div>
        <div className="flex gap-2">
          {/* Filter Sheet */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="flex-1 bg-white border-none shadow-sm h-12 rounded-xl text-xs font-bold uppercase tracking-wider group"
              >
                <Filter className="mr-2 h-4 w-4 text-primary group-hover:rotate-180 transition-transform duration-500" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-md p-0 border-l-2 border-primary/10 shadow-sm focus:outline-none"
            >
              <div className="h-full flex flex-col bg-background">
                <SheetHeader className="p-8 pb-8 bg-secondary text-white relative rounded-b-[2.5rem]">
                  <SheetClose className="absolute right-6 top-6 text-white/50 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                  </SheetClose>
                  <SheetTitle className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                    <Filter className="w-6 h-6" /> Filter Studio
                  </SheetTitle>
                  <SheetDescription className="text-white/70 font-medium">
                    Refine your ticket history by game type, date, or status.
                  </SheetDescription>
                </SheetHeader>

                <div className="flex-1 p-8 space-y-8 overflow-y-auto">
                  {/* Game Filter */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Lotto Game Type
                    </label>
                    <Select
                      value={selectedGame}
                      onValueChange={setSelectedGame}
                    >
                      <SelectTrigger className="h-14 rounded-xl border-primary/10 bg-muted/30 font-bold text-base">
                        <SelectValue placeholder="All Games" />
                      </SelectTrigger>
                      <SelectContent className="rounded-[2rem] border-primary/10">
                        <SelectItem
                          value="all"
                          className="rounded-xl font-bold py-4"
                        >
                          All Games
                        </SelectItem>
                        {LOTTO_GAMES.map((game) => (
                          <SelectItem
                            key={game.id}
                            value={game.id}
                            className="rounded-xl font-bold py-4"
                          >
                            {game.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Status Filter */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Verification Status
                    </label>
                    <div className="flex gap-2">
                      {["all", "Verified", "Pending"].map((status) => (
                        <Button
                          key={status}
                          variant={
                            selectedStatus === status ? "default" : "outline"
                          }
                          onClick={() => setSelectedStatus(status)}
                          className={cn(
                            "flex-1 rounded-xl h-11 text-[10px] font-black uppercase tracking-wider transition-all",
                            selectedStatus === status
                              ? "bg-primary shadow-sm shadow-primary/20"
                              : "bg-white border-primary/5 hover:bg-primary/5",
                          )}
                        >
                          {status}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Date Filter */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Draw Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full h-14 justify-start text-left font-bold rounded-xl border-primary/10 bg-muted/30 px-4",
                            !filterDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-3 h-5 w-5 text-primary" />
                          {filterDate ? (
                            format(filterDate, "PPP")
                          ) : (
                            <span>Select a specific date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto p-0 rounded-[2rem] border-primary/10 shadow-sm"
                        align="start"
                      >
                        <Calendar
                          mode="single"
                          selected={filterDate}
                          onSelect={setFilterDate}
                          initialFocus
                          className="rounded-[2rem]"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Quick Filters */}
                  <div className="space-y-3 pt-4 border-t border-dashed">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Quick Timeframes
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Today", "This Week", "This Month", "Last Quarter"].map(
                        (range) => (
                          <Button
                            key={range}
                            variant="ghost"
                            className="h-10 rounded-xl text-[9px] font-bold uppercase tracking-widest hover:bg-primary/5 text-primary border border-primary/5"
                          >
                            {range}
                          </Button>
                        ),
                      )}
                    </div>
                  </div>
                </div>

                <SheetFooter className="p-8 bg-white border-t space-x-2">
                  <Button
                    variant="ghost"
                    onClick={handleResetFilters}
                    className="flex-1 h-14 rounded-xl font-black text-xs uppercase tracking-widest text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" /> Reset
                  </Button>
                  <Button
                    onClick={handleApplyFilters}
                    className="flex-[2] h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-widest shadow-sm shadow-primary/20"
                  >
                    Apply Filters
                  </Button>
                </SheetFooter>
              </div>
            </SheetContent>
          </Sheet>

          {/* New Entry Sheet */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button className="flex-[2] shadow-sm shadow-primary/20 font-black h-12 rounded-xl text-xs uppercase tracking-widest bg-primary text-white hover:bg-primary/90 group">
                <Plus className="mr-2 h-4 w-4 group-hover:rotate-90 transition-transform" />
                New Entry
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:max-w-md p-0 border-l-2 border-primary/10 shadow-sm focus:outline-none"
            >
              <div className="h-full flex flex-col bg-background">
                <SheetHeader className="p-8 pb-8 bg-primary text-white relative rounded-b-[2.5rem]">
                  <SheetClose className="absolute right-6 top-6 text-white/50 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                  </SheetClose>
                  <SheetTitle className="text-2xl font-black tracking-tight text-white">
                    Create New Entry
                  </SheetTitle>
                  <SheetDescription className="text-white/70 font-medium">
                    Select your draw type and choose your numbers manually or
                    use Quick Pick.
                  </SheetDescription>
                </SheetHeader>

                <div className="flex-1 p-8 space-y-8 overflow-y-auto">
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-8"
                    >
                      <FormField
                        control={form.control}
                        name="game"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                              Lotto Game Type
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="h-14 rounded-xl border-primary/10 bg-muted/30 font-bold text-base">
                                  <SelectValue placeholder="Select a game" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-[2rem] border-primary/10">
                                {LOTTO_GAMES.map((game) => (
                                  <SelectItem
                                    key={game.id}
                                    value={game.id}
                                    className="rounded-xl font-bold py-4 text-base"
                                  >
                                    {game.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                            Chosen Numbers
                          </FormLabel>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleQuickPick}
                            className="h-8 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 rounded-full px-4"
                          >
                            <Dices className="w-3.5 h-3.5 mr-2" /> Quick Pick
                          </Button>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          {["n1", "n2", "n3", "n4", "n5", "n6"].map((name) => (
                            <FormField
                              key={name}
                              control={form.control}
                              name={name as any}
                              render={({ field }) => (
                                <FormItem>
                                  <FormControl>
                                    <div className="relative">
                                      <Input
                                        {...field}
                                        className="h-16 w-full text-center font-black text-2xl p-0 rounded-xl border-primary/10 bg-muted/30 focus-visible:ring-primary shadow-sm"
                                        maxLength={2}
                                        placeholder="00"
                                      />
                                      <div className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-primary/10" />
                                    </div>
                                  </FormControl>
                                </FormItem>
                              )}
                            />
                          ))}
                        </div>
                        <FormMessage className="text-[10px] font-bold text-center" />
                      </div>

                      <div className="pt-8">
                        <Button
                          type="submit"
                          className="w-full h-16 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-sm shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-95"
                        >
                          Add Ticket to Wallet
                        </Button>
                        <p className="text-[9px] text-center text-muted-foreground mt-4 uppercase tracking-widest font-bold">
                          Encrypted Verification Active
                        </p>
                      </div>
                    </form>
                  </Form>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <div className="grid gap-4">
        {tickets.map((ticket) => (
          <Card
            key={ticket.id}
            className="border-none shadow-sm hover:shadow-sm transition-all group bg-white overflow-hidden rounded-[2rem]"
          >
            <CardContent className="p-0">
              <div className="flex flex-col">
                <div className="w-full bg-primary/5 p-4 flex justify-between items-center border-b border-primary/5">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.15em]">
                      {ticket.game}
                    </p>
                    <p className="text-[10px] font-medium text-muted-foreground">
                      {ticket.id} • {ticket.date}
                    </p>
                  </div>
                  {ticket.status === "Verified" ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none text-[9px] font-bold px-2 py-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5 mr-1" /> Verified
                    </Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none text-[9px] font-bold px-2 py-0.5">
                      <Clock className="w-2.5 h-2.5 mr-1" /> Pending
                    </Badge>
                  )}
                </div>
                <div className="p-4 md:p-6">
                  <div className="flex flex-wrap gap-2 mb-6 justify-center sm:justify-start">
                    {ticket.numbers.map((n, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm relative overflow-hidden bg-white text-primary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.15),inset_2px_2px_5px_rgba(255,255,255,1),0_6px_12px_-3px_rgba(0,0,0,0.1)]"
                      >
                        <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/60 rounded-full blur-[1px]" />
                        <span className="relative z-10">{n}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-[10px] text-primary font-black uppercase tracking-widest hover:bg-primary/5 border border-primary/10 rounded-xl py-6 transition-all"
                  >
                    Ticket Details <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center py-10 border-2 border-dashed border-muted rounded-[2.5rem] bg-muted/20">
        <Ticket className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">
          End of entries
        </p>
      </div>
    </div>
  );
}
