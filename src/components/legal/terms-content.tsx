"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import {
  Scale,
  ShieldCheck,
  AlertTriangle,
  Info,
  ShieldAlert,
  Send,
  MessageSquare,
  FileText,
} from "lucide-react";

const feedbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FeedbackValues = z.infer<typeof feedbackSchema>;

export function TermsContent() {
  const { toast } = useToast();
  const form = useForm<FeedbackValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onFeedbackSubmit(values: FeedbackValues) {
    console.log(values);
    toast({
      title: "Legal Inquiry Received",
      description:
        "Our legal department will review your message and get back to you shortly.",
    });
    form.reset();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary rounded-xl shadow-sm shadow-primary/20">
            <Scale className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary tracking-tighter">
              Terms of Use
            </h1>
            <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest">
              Effective Date: February 21, 2026
            </p>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          By downloading or using LottoPing, you agree to be bound by these
          Terms of Use. If you do not agree, please do not use the application.
        </p>
      </div>

      {/* Terms Sections */}
      <div className="grid gap-6">
        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Info className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                1. Nature of Service
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-sm text-muted-foreground leading-relaxed">
              LottoPing is an informational utility app. We do not sell lottery
              tickets, facilitate gambling, or process financial transactions.
              Our platform is designed solely for data visualization and results
              tracking.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ShieldCheck className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                2. Accuracy of Information
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
              <h3 className="font-black text-xs uppercase tracking-widest text-primary mb-1">
                No Guarantee
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                While we aim for real-time accuracy, lottery results are sourced
                from third-party public records. LottoPing does not guarantee
                the accuracy, completeness, or timeliness of any results shown.
              </p>
            </div>
            <div className="p-4 bg-secondary/5 rounded-xl border border-secondary/10">
              <h3 className="font-black text-xs uppercase tracking-widest text-secondary mb-1">
                Official Verification Required
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                You are strictly required to verify your physical tickets at an
                official authorized lottery outlet or via the official governing
                body's website (e.g., PCSO) before claiming a prize or
                discarding a ticket.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <AlertTriangle className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                3. Disclaimer of Liability
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              LottoPing, its developers, and affiliates shall not be held liable
              for any financial losses, missed winnings, or emotional distress
              resulting from:
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                Incorrect or delayed lottery results shown within the app.
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                Failure of push notifications or alerts to deliver on time.
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                Technical glitches, server downtime, or app unavailability.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ShieldAlert className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                4. No Affiliation
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-sm text-muted-foreground leading-relaxed">
              LottoPing is an independent entity. It is not an official app of,
              nor is it endorsed by, the Philippine Charity Sweepstakes Office
              (PCSO) or any other government agency. All trademarks belong to
              their respective owners.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ShieldCheck className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                5. Responsible Play
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Users must be of legal age to play the lottery in their respective
              jurisdiction. LottoPing encourages responsible play and is not
              responsible for any gambling-related issues. If you or someone you
              know is struggling with gambling, please seek professional
              support.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feedback Form Section */}
      <section id="terms-feedback" className="pt-12 border-t border-dashed">
        <div className="max-w-2xl">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-primary mb-2">
              <MessageSquare className="w-5 h-5" />
              <h2 className="text-2xl font-black tracking-tighter uppercase">
                Terms Inquiry
              </h2>
            </div>
            <p className="text-muted-foreground">
              Have questions about our Terms of Use? Reach out to our legal team
              below.
            </p>
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onFeedbackSubmit)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Your Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Juan dela Cruz"
                          className="h-12 rounded-xl bg-white border-primary/10"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="juan@example.com"
                          className="h-12 rounded-xl bg-white border-primary/10"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Inquiry Details
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How can we clarify our terms for you?"
                        className="min-h-[150px] rounded-xl bg-white border-primary/10 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="h-14 w-full sm:w-auto px-10 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-xs uppercase tracking-widest shadow-sm shadow-primary/20"
              >
                <Send className="w-4 h-4 mr-2" /> Send Inquiry
              </Button>
            </form>
          </Form>
        </div>
      </section>
    </div>
  );
}
