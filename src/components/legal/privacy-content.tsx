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
  ShieldCheck,
  Lock,
  Eye,
  Server,
  Trash2,
  Send,
  MessageSquare,
} from "lucide-react";

const feedbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FeedbackValues = z.infer<typeof feedbackSchema>;

export function PrivacyContent() {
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
      title: "Privacy Inquiry Received",
      description:
        "Our legal team will review your message and get back to you shortly.",
    });
    form.reset();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary rounded-xl shadow-sm shadow-primary/20">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary tracking-tighter">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest">
              Last Updated: February 21, 2026
            </p>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          This Privacy Policy describes how LottoPing ("we," "our," or "the
          App") collects, uses, and shares your information when you use our
          mobile application.
        </p>
      </div>

      {/* Policy Sections */}
      <div className="grid gap-6">
        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Eye className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                1. Information We Collect
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0 space-y-6">
            <div className="space-y-4">
              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                <h3 className="font-black text-xs uppercase tracking-widest text-primary mb-1">
                  Push Notification Tokens
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  To send you real-time lottery results (the "Ping"), we collect
                  a unique identifier from your device (Push Token). This is
                  anonymized and used solely to route notifications to your
                  phone.
                </p>
              </div>
              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                <h3 className="font-black text-xs uppercase tracking-widest text-primary mb-1">
                  Device Information
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We may collect basic technical data such as your device model,
                  operating system version, and unique device identifiers to
                  ensure app compatibility and bug reporting.
                </p>
              </div>
              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                <h3 className="font-black text-xs uppercase tracking-widest text-primary mb-1">
                  Usage Data
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We collect non-personal information on how you interact with
                  the app (e.g., which lottery draws you view most frequently)
                  to improve our interface.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Server className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                2. How We Use Your Information
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                To provide and maintain the Service.
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                To send timely alerts for lottery draws you have subscribed to.
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                To monitor and analyze usage trends to improve the user
                experience.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <ShieldCheck className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                3. Third-Party Services
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-sm text-muted-foreground leading-relaxed">
              We may use third-party service providers (such as Google Firebase
              or OneSignal) to facilitate our notifications. These providers
              have access to your device token only to perform these tasks on
              our behalf and are obligated not to disclose or use it for any
              other purpose.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Trash2 className="w-5 h-5" />
              <CardTitle className="text-xl font-black uppercase tracking-tight">
                4. Data Retention
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Device tokens are stored only as long as the app is installed and
              notification permissions are active. You can opt out of all
              notifications at any time through your device settings.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feedback Form Section */}
      <section id="privacy-feedback" className="pt-12 border-t border-dashed">
        <div className="max-w-2xl">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-primary mb-2">
              <MessageSquare className="w-5 h-5" />
              <h2 className="text-2xl font-black tracking-tighter uppercase">
                Privacy Inquiry
              </h2>
            </div>
            <p className="text-muted-foreground">
              Have questions about your data? Reach out to our privacy officer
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
                      Question or Feedback
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How can we help with your privacy concerns?"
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
