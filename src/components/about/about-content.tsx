"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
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
import { Info, ShieldAlert, Heart, Send, MessageSquare } from "lucide-react";

const feedbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FeedbackValues = z.infer<typeof feedbackSchema>;

export function AboutContent() {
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
      title: "Feedback Received!",
      description:
        "Thank you for helping us improve LottoPing. We'll review your message shortly.",
    });
    form.reset();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary rounded-xl shadow-sm shadow-primary/20">
            <Info className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary tracking-tighter">
              About LottoPing
            </h1>
            <p className="text-muted-foreground font-medium">
              Your professional companion for real-time lottery insights.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid gap-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <Heart className="w-5 h-5 fill-primary/10" />
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome to LottoPing
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            LottoPing is your dedicated companion for real-time lottery updates
            and notifications. Our mission is to provide lottery enthusiasts
            with a fast, clean, and reliable way to track results, analyze past
            draws, and stay informed without the hassle of manual searching.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Built for the community, LottoPing focuses on delivering the latest
            winning numbers directly to your pocket the moment they are
            announced.
          </p>
        </section>

        <Card className="border-none shadow-sm bg-primary/5 rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ShieldAlert className="w-6 h-6" />
              <CardTitle className="text-2xl font-black uppercase tracking-tight">
                Important Notices & Disclaimers
              </CardTitle>
            </div>
            <CardDescription className="text-sm font-medium">
              Please read our official guidelines carefully.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <div className="space-y-2">
              <h3 className="font-black text-xs uppercase tracking-widest text-primary">
                Verification of Results
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                While we strive for 100% accuracy, LottoPing is not an official
                lottery representative. All results provided are for
                informational purposes only. Please always verify your tickets
                at an official lottery outlet or via the official governing body
                (such as the PCSO) before taking action or discarding your
                tickets.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xs uppercase tracking-widest text-primary">
                No Official Affiliation
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                LottoPing is an independent application. We are not affiliated
                with, associated with, endorsed by, or in any way officially
                connected to the Philippine Charity Sweepstakes Office (PCSO) or
                any other official government lottery organization.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xs uppercase tracking-widest text-primary">
                Limitation of Liability
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                LottoPing is not liable for any losses—financial or
                otherwise—resulting from technical errors, delayed push
                notifications, or inaccuracies in the data displayed. Use of
                this app is at your own risk.
              </p>
            </div>
            <div className="p-4 bg-white/50 rounded-xl border border-primary/10">
              <h3 className="font-black text-xs uppercase tracking-widest text-secondary mb-1">
                Play Responsibly
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The lottery is a game of pure chance. Any "lucky numbers" or
                statistical features provided within this app are for
                entertainment purposes only and do not increase your odds of
                winning. We encourage all our users to play responsibly. If you
                or someone you know is struggling with gambling, please seek
                professional support.
              </p>
            </div>
          </CardContent>
        </Card>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <MessageSquare className="w-5 h-5 fill-primary/10" />
            <h2 className="text-2xl font-bold tracking-tight">
              Our Commitment
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            We are constantly working to improve the LottoPing experience. If
            you have feedback, find a bug, or want to suggest a feature, we
            would love to hear from you! Thank you for choosing LottoPing!
          </p>
        </section>
      </div>

      {/* Feedback Form Section */}
      <section id="feedback" className="pt-12 border-t border-dashed">
        <div className="max-w-2xl">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-primary tracking-tighter">
              Connect with Us
            </h2>
            <p className="text-muted-foreground">
              Have a suggestion or found a bug? Let our team know below.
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
                      Message
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How can we help?"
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
                <Send className="w-4 h-4 mr-2" /> Send Feedback
              </Button>
            </form>
          </Form>
        </div>
      </section>
    </div>
  );
}
