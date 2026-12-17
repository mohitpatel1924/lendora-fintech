import { Check } from "lucide-react";

import { bookingSteps } from "@/config/booking";
import { cn } from "@/lib/utils";
import type { BookingStep } from "@/types/booking";

interface BookingProgressProps {
  currentStep: BookingStep;
}

export function BookingProgress({
  currentStep,
}: BookingProgressProps) {
  const progress =
    ((currentStep - 1) / (bookingSteps.length - 1)) * 100;

  return (
    <nav aria-label="Application progress">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-[16.66%] right-[16.66%] top-6 h-0.5 bg-border"
        >
          <div
            className="h-full bg-primary transition-all duration-500 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-3 gap-2">
          {bookingSteps.map((step) => {
            const completed = step.id < currentStep;
            const active = step.id === currentStep;

            return (
              <li
                key={step.id}
                aria-current={active ? "step" : undefined}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full border-2 bg-background text-sm font-semibold transition-colors",
                    completed &&
                      "border-primary bg-primary text-primary-foreground",
                    active &&
                      "border-primary text-primary ring-4 ring-primary/10",
                    !active &&
                      !completed &&
                      "border-border text-muted-foreground"
                  )}
                >
                  {completed ? (
                    <>
                      <Check className="size-5" />
                      <span className="sr-only">
                        Completed
                      </span>
                    </>
                  ) : (
                    `0${step.id}`
                  )}
                </div>

                <p
                  className={cn(
                    "mt-4 text-xs font-semibold sm:text-sm",
                    active || completed
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </p>

                <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      <p
        aria-live="polite"
        className="mt-6 text-center text-xs text-muted-foreground"
      >
        Step {currentStep} of {bookingSteps.length}
      </p>
    </nav>
  );
}