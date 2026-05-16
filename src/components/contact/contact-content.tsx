"use client";

import * as React from "react";
import { Mail, MessageCircle, Phone, Globe, MessageSquare } from "lucide-react";
import { ContactForm } from "./contact-form";
import { Card, CardContent } from "@/components/ui/card";

export function ContactContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary rounded-lg shadow-sm shadow-primary/20 text-white">
            <Mail className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-primary tracking-tighter">
              Contact Us
            </h1>
            <p className="text-muted-foreground font-medium">
              We're here to help with any questions or support needs.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Mail,
            label: "Email Support",
            value: "support@lottoping.com",
            color: "text-blue-500",
          },
          {
            icon: MessageCircle,
            label: "Community",
            value: "@lottoping_studio",
            color: "text-secondary",
          },
          {
            icon: Globe,
            label: "Office",
            value: "Metro Manila, PH",
            color: "text-primary",
          },
        ].map((item, i) => (
          <Card
            key={i}
            className="border-none bg-white shadow-sm rounded-lg overflow-hidden group hover:shadow-sm transition-all"
          >
            <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
              <div
                className={`p-3 rounded-xl bg-muted/50 ${item.color} group-hover:scale-110 transition-transform`}
              >
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  {item.label}
                </p>
                <p className="text-sm font-bold text-foreground">
                  {item.value}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Form Section */}
      <section className="bg-white/40 rounded-[2.5rem] border-2 border-dashed border-primary/10 p-8 md:p-12 space-y-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-primary mb-2">
              <MessageSquare className="w-5 h-5" />
              <h2 className="text-2xl font-black tracking-tighter uppercase">
                Support Request
              </h2>
            </div>
            <p className="text-muted-foreground">
              Fill out the form below and our team will get back to you shortly.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
