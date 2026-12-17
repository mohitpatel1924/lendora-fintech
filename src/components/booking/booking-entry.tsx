"use client";

import { useSearchParams } from "next/navigation";

import { BookingForm } from "./booking-form";
import { loanProducts } from "@/config/loan-products";
import { bookingLimits } from "@/config/booking";

export function BookingEntry() {
  const searchParams = useSearchParams();

  const product = searchParams.get("product");
  const amount = searchParams.get("amount");

  const initialProduct = loanProducts.find(
    (item) => item.id === product
  )?.id;

  const parsedAmount = Number(amount);

  const initialAmount =
    amount !== null &&
    Number.isInteger(parsedAmount) &&
    parsedAmount >= bookingLimits.minAmount &&
    parsedAmount <= bookingLimits.maxAmount
      ? parsedAmount
      : bookingLimits.defaultAmount;

  return (
    <BookingForm
      key={`${initialProduct ?? "default"}-${initialAmount}`}
      initialProduct={initialProduct}
      initialAmount={initialAmount}
    />
  );
}