"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowUpRight } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import { Button } from "@/components/ui/button";
import {
  calculateEMI,
  formatCurrency,
} from "@/lib/calculations/emi";

interface RangeFieldProps {
  id: string;
  label: string;
  value: number;
  displayValue: string;
  min: number;
  max: number;
  step: number;
  minLabel: string;
  maxLabel: string;
  onChange: (value: number) => void;
}

function RangeField({
  id,
  label,
  value,
  displayValue,
  min,
  max,
  step,
  minLabel,
  maxLabel,
  onChange,
}: RangeFieldProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>

        <output
          htmlFor={id}
          className="rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary"
        >
          {displayValue}
        </output>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={displayValue}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="h-2 w-full cursor-pointer accent-primary"
      />

      <div className="mt-2 flex justify-between text-xs text-muted-foreground">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

export function EMICalculator() {
  const [amount, setAmount] = useState(250000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(24);

  const result = calculateEMI(amount, rate, months);

  const chartData = [
    {
      name: "Principal",
      value: result.principal,
      color: "var(--chart-1)",
    },
    {
      name: "Interest",
      value: result.totalInterest,
      color: "var(--chart-3)",
    },
  ];

  return (
    <section
      id="emi-calculator"
      className="section-spacing scroll-mt-24"
    >
      <div className="site-container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Calculator className="size-7" />
          </div>

          <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-primary">
            Financial planning
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            Plan your repayments.
          </h2>

          <p className="mt-5 leading-7 text-muted-foreground">
            Estimate your monthly instalments before
            submitting a financing enquiry.
          </p>
        </div>

        <div className="card-shadow mt-12 grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2">
          <div className="space-y-10 p-6 sm:p-10">
            <RangeField
              id="loan-amount"
              label="Loan amount"
              value={amount}
              displayValue={formatCurrency(amount)}
              min={10000}
              max={1000000}
              step={10000}
              minLabel="₹10,000"
              maxLabel="₹10,00,000"
              onChange={setAmount}
            />

            <RangeField
              id="interest-rate"
              label="Annual interest rate"
              value={rate}
              displayValue={`${rate}%`}
              min={0}
              max={30}
              step={0.5}
              minLabel="0%"
              maxLabel="30%"
              onChange={setRate}
            />

            <RangeField
              id="loan-duration"
              label="Repayment duration"
              value={months}
              displayValue={`${months} months`}
              min={6}
              max={60}
              step={6}
              minLabel="6 months"
              maxLabel="60 months"
              onChange={setMonths}
            />

            <div className="rounded-xl border border-border bg-muted/50 p-4 text-xs leading-6 text-muted-foreground">
              This calculator provides illustrative estimates
              only. Actual interest rates, fees and repayment
              terms may differ.
            </div>
          </div>

          <div className="border-t border-border bg-(--surface) p-6 sm:p-10 lg:border-l lg:border-t-0">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Estimated monthly EMI
              </p>

              <p className="mt-3 text-4xl font-bold tracking-tight text-primary sm:text-5xl">
                {formatCurrency(result.monthlyEMI)}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto mt-6 h-56 w-full max-w-xs"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={3}
                    stroke="none"
                    isAnimationActive={false}
                  >
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs text-muted-foreground">
                  Total repayment
                </span>

                <span className="mt-1 text-lg font-bold">
                  {formatCurrency(result.totalPayment)}
                </span>
              </div>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-3 rounded-full bg-chart-1" />
                  Principal amount
                </dt>

                <dd className="font-semibold">
                  {formatCurrency(result.principal)}
                </dd>
              </div>

              <div className="flex justify-between gap-3">
                <dt className="flex items-center gap-2 text-muted-foreground">
                  <span className="size-3 rounded-full bg-chart-3" />
                  Total interest
                </dt>

                <dd className="font-semibold">
                  {formatCurrency(result.totalInterest)}
                </dd>
              </div>

              <div className="flex justify-between gap-3 border-t border-border pt-4">
                <dt className="font-medium">
                  Total repayment
                </dt>

                <dd className="font-bold">
                  {formatCurrency(result.totalPayment)}
                </dd>
              </div>
            </dl>

            <Button
              size="lg"
              className="brand-shadow mt-8 w-full rounded-xl"
              nativeButton={false}
              render={
                <Link href={`/apply?amount=${amount}`} />
              }
            >
              Start Your Enquiry
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}