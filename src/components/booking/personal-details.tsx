"use client";

import { UserRound, Mail, Phone } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FormField } from "./form-field";
import type { BookingFormValues } from "@/types/booking";

export function PersonalDetails() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();

  return (
    <div className="space-y-8">
      <div>
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <UserRound className="size-6" />
        </div>

        <h2 className="mt-5 text-2xl font-bold tracking-tight">
          Tell us about yourself
        </h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Enter your basic contact information to get started
          with your financing enquiry.
        </p>
      </div>

      <FormField
        id="fullName"
        label="Full Name"
        required
        error={errors.fullName?.message}
      >
        <div className="relative">
          <UserRound className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />

          <Input
            id="fullName"
            placeholder="Enter your full name"
            autoComplete="name"
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={
              errors.fullName ? "fullName-error" : undefined
            }
            className="h-12 rounded-xl pl-12"
            {...register("fullName")}
          />
        </div>
      </FormField>

      <FormField
        id="email"
        label="Email Address"
        required
        error={errors.email?.message}
        description="Your enquiry confirmation will be sent to this email address when the email service is enabled."
      >
        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />

          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={
              errors.email
                ? "email-description email-error"
                : "email-description"
            }
            className="h-12 rounded-xl pl-12"
            {...register("email")}
          />
        </div>
      </FormField>

      <FormField
        id="phone"
        label="Mobile Number"
        required
        error={errors.phone?.message}
      >
        <div className="relative">
          <Phone className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />

          <span className="absolute left-12 top-1/2 -translate-y-1/2 border-r border-border pr-3 text-sm text-muted-foreground">
            +91
          </span>

          <Input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            placeholder="9876543210"
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={
              errors.phone ? "phone-error" : undefined
            }
            className="h-12 rounded-xl pl-24"
            {...register("phone")}
          />
        </div>
      </FormField>
    </div>
  );
}