"use client";

import {
  Wallet,
  TrendingUp,
  Wrench,
  CheckCircle2,
} from "lucide-react";

import {
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "./form-field";

import { loanProducts } from "@/config/loan-products";
import {
  bookingLimits,
  loanTenures,
} from "@/config/booking";

import { cn } from "@/lib/utils";
import type { BookingFormValues } from "@/types/booking";

const icons = {
  "working-capital": Wallet,
  "business-expansion": TrendingUp,
  "equipment-finance": Wrench,
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function FinancingDetails() {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<BookingFormValues>();

  const loanProduct = useWatch({
    control,
    name: "loanProduct",
  });

  const loanAmount = useWatch({
    control,
    name: "loanAmount",
  });

  const purpose = useWatch({
    control,
    name: "purpose",
  });

  const displayAmount = Number.isFinite(loanAmount)
    ? loanAmount
    : bookingLimits.defaultAmount;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Wallet className="size-6" />
        </div>

        <h2 className="mt-5 text-2xl font-bold tracking-tight">
          Your financing requirements
        </h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Choose the financing option that best matches
          your business requirements.
        </p>
      </div>

      <fieldset
        aria-describedby={
          errors.loanProduct
            ? "loanProduct-error"
            : undefined
        }
        className="space-y-3"
      >
        <legend className="mb-3 text-sm font-medium">
          Select Loan Product
          <span className="ml-1 text-destructive">*</span>
        </legend>

        {loanProducts.map((product) => {
          const Icon = icons[product.id];
          const selected = loanProduct === product.id;

          return (
            <label
              key={product.id}
              className={cn(
                "relative flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-ring",
                selected
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/40"
              )}
            >
             <input
              type="radio"
              value={product.id}
              className="sr-only"
              required
              {...register("loanProduct")}
             />

              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold">
                  {product.name}
                </p>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {product.category}
                </p>
              </div>

              {selected && (
                <CheckCircle2
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary"
                />
              )}
            </label>
          );
        })}

        {errors.loanProduct && (
          <p
            id="loanProduct-error"
            role="alert"
            className="text-xs text-destructive"
          >
            {errors.loanProduct.message}
          </p>
        )}
      </fieldset>

      <div className="rounded-2xl border border-border bg-muted/30 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="loanAmount"
            className="text-sm font-medium"
          >
            Required Loan Amount
          </label>

          <span className="text-2xl font-bold text-primary">
            {currency.format(displayAmount)}
          </span>
        </div>

        <input
          type="range"
          aria-label="Adjust required loan amount"
          min={bookingLimits.minAmount}
          max={bookingLimits.maxAmount}
          step={10000}
          value={displayAmount}
          onChange={(event) =>
            setValue(
              "loanAmount",
              Number(event.target.value),
              {
                shouldValidate: true,
                shouldDirty: true,
              }
            )
          }
          className="mt-6 w-full cursor-pointer accent-primary"
        />

        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>
            {currency.format(bookingLimits.minAmount)}
          </span>

          <span>
            {currency.format(bookingLimits.maxAmount)}
          </span>
        </div>

        <div className="mt-5">
          <Input
            id="loanAmount"
            type="number"
            min={bookingLimits.minAmount}
            max={bookingLimits.maxAmount}
            step={1}
            aria-required="true"
            aria-invalid={!!errors.loanAmount}
            aria-describedby={
              errors.loanAmount
                ? "loanAmount-error"
                : undefined
            }
            className="h-12 rounded-xl"
            {...register("loanAmount", {
              valueAsNumber: true,
            })}
          />

          {errors.loanAmount && (
            <p
              id="loanAmount-error"
              role="alert"
              className="mt-2 text-xs text-destructive"
            >
              {errors.loanAmount.message}
            </p>
          )}
        </div>
      </div>

      <FormField
        id="tenure"
        label="Preferred Repayment Duration"
        required
        error={errors.tenure?.message}
      >
        <select
          id="tenure"
          aria-required="true"
          aria-invalid={!!errors.tenure}
          aria-describedby={
            errors.tenure ? "tenure-error" : undefined
          }
          className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          {...register("tenure", {
            valueAsNumber: true,
          })}
        >
          {loanTenures.map((tenure) => (
            <option key={tenure} value={tenure}>
              {tenure} Months
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="purpose"
        label="Purpose of Financing"
        required
        error={errors.purpose?.message}
      >
        <Textarea
          id="purpose"
          placeholder="Tell us how you plan to use the financing for your business..."
          maxLength={500}
          aria-required="true"
          aria-invalid={!!errors.purpose}
          aria-describedby={
            errors.purpose ? "purpose-error" : undefined
          }
          className="min-h-32 resize-y rounded-xl"
          {...register("purpose")}
        />

        <p className="text-right text-xs text-muted-foreground">
          {purpose?.length ?? 0}/500 characters
        </p>
      </FormField>
    </div>
  );
}