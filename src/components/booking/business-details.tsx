"use client";

import { Store } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { FormField } from "./form-field";

import {
  businessTypes,
  businessDurations,
  revenueRanges,
} from "@/config/booking";

import type { BookingFormValues } from "@/types/booking";

const selectClass =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function BusinessDetails() {
  const {
    register,
    formState: { errors },
  } = useFormContext<BookingFormValues>();

  return (
    <div className="space-y-8">
      <div>
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Store className="size-6" />
        </div>

        <h2 className="mt-5 text-2xl font-bold tracking-tight">
          Tell us about your business
        </h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Share some information about your business and
          its current operations.
        </p>
      </div>

      <FormField
        id="businessName"
        label="Business Name"
        required
        error={errors.businessName?.message}
      >
        <Input
          id="businessName"
          placeholder="Enter your business name"
          autoComplete="organization"
          aria-required="true"
          aria-invalid={!!errors.businessName}
          aria-describedby={
            errors.businessName
              ? "businessName-error"
              : undefined
          }
          className="h-12 rounded-xl"
          {...register("businessName")}
        />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          id="businessType"
          label="Business Type"
          required
          error={errors.businessType?.message}
        >
          <select
            id="businessType"
            className={selectClass}
            aria-required="true"
            aria-invalid={!!errors.businessType}
            aria-describedby={
              errors.businessType
                ? "businessType-error"
                : undefined
            }
            {...register("businessType")}
          >
            <option value="">Select business type</option>

            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="city"
          label="Business City"
          required
          error={errors.city?.message}
        >
          <Input
            id="city"
            placeholder="Enter your city"
            autoComplete="address-level2"
            aria-required="true"
            aria-invalid={!!errors.city}
            aria-describedby={
              errors.city ? "city-error" : undefined
            }
            className="h-12 rounded-xl"
            {...register("city")}
          />
        </FormField>
      </div>

      <FormField
        id="businessDuration"
        label="How long have you been operating?"
        required
        error={errors.businessDuration?.message}
      >
        <select
          id="businessDuration"
          className={selectClass}
          aria-required="true"
          aria-invalid={!!errors.businessDuration}
          aria-describedby={
            errors.businessDuration
              ? "businessDuration-error"
              : undefined
          }
          {...register("businessDuration")}
        >
          <option value="">Select business duration</option>

          {businessDurations.map((duration) => (
            <option key={duration} value={duration}>
              {duration}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="monthlyRevenue"
        label="Approximate Monthly Revenue"
        required
        error={errors.monthlyRevenue?.message}
      >
        <select
          id="monthlyRevenue"
          className={selectClass}
          aria-required="true"
          aria-invalid={!!errors.monthlyRevenue}
          aria-describedby={
            errors.monthlyRevenue
              ? "monthlyRevenue-error"
              : undefined
          }
          {...register("monthlyRevenue")}
        >
          <option value="">Select revenue range</option>

          {revenueRanges.map((revenue) => (
            <option key={revenue} value={revenue}>
              {revenue}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  );
}