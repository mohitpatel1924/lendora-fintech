"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { BookingProgress } from "./booking-progress";
import { PersonalDetails } from "./personal-details";
import { BusinessDetails } from "./business-details";
import { FinancingDetails } from "./financing-details";
import { ApplicationReview } from "./application-review";
import { BookingSuccess } from "./booking-success";

import { bookingSchema } from "@/lib/validations/booking";
import { bookingLimits } from "@/config/booking";
import { useBooking, getBookingError } from "@/hooks/use-booking";

import {
  stepFields,
  type BookingStep,
  type BookingFormValues,
} from "@/types/booking";

interface BookingFormProps {
  initialProduct?: BookingFormValues["loanProduct"];
  initialAmount?: number;
}

interface BookingConfirmation {
  referenceId: string;
  submittedAt: string;
}

export function BookingForm({
  initialProduct,
  initialAmount,
}: BookingFormProps) {
  const [step, setStep] = useState<BookingStep>(1);
  const [direction, setDirection] = useState(1);
  const [submissionError, setSubmissionError] = useState("");
  const [confirmation, setConfirmation] =
    useState<BookingConfirmation | null>(null);

  const reduceMotion = useReducedMotion();
  const formRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const submissionLock = useRef(false);

  const booking = useBooking();

  const methods = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    mode: "onTouched",
    shouldUnregister: false,
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      businessName: "",
      city: "",
      loanProduct: initialProduct ?? "working-capital",
      loanAmount: initialAmount ?? bookingLimits.defaultAmount,
      tenure: bookingLimits.defaultTenure,
      purpose: "",
      consent: false,
    },
  });

  const {
    trigger,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const isProcessing = isSubmitting || booking.isPending;

  useEffect(() => {
    if (confirmation) {
      successRef.current?.focus({ preventScroll: true });

      successRef.current?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    }
  }, [confirmation, reduceMotion]);

  function changeStep(nextStep: BookingStep) {
    if (submissionLock.current) return;

    setDirection(nextStep >= step ? 1 : -1);
    setStep(nextStep);
    setSubmissionError("");

    formRef.current?.focus({
      preventScroll: true,
    });

    formRef.current?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  }

  async function nextStep() {
    if (isProcessing) return;

    const valid = await trigger(stepFields[step], {
      shouldFocus: true,
    });

    if (!valid) return;

    if (step === 1) changeStep(2);
    if (step === 2) changeStep(3);
  }

  function previousStep() {
    if (isProcessing) return;

    if (step === 3) changeStep(2);
    if (step === 2) changeStep(1);
  }

  async function onSubmit(data: BookingFormValues) {
    if (submissionLock.current) return;

    submissionLock.current = true;
    setSubmissionError("");

    try {
      const response = await booking.mutateAsync(data);

      if (!response.success || !response.data) {
        throw new Error("Submission could not be confirmed");
      }

      setConfirmation({
        referenceId: response.data.referenceId,
        submittedAt: response.data.submittedAt,
      });

      toast.success("Enquiry submitted successfully");
    } catch (error) {
      const message = getBookingError(error);

      setSubmissionError(message);
      toast.error(message);
    } finally {
      submissionLock.current = false;
    }
  }

  function startNewBooking() {
    reset();
    booking.reset();
    setConfirmation(null);
    setSubmissionError("");
    setDirection(1);
    setStep(1);
  }

  if (confirmation) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="scroll-mt-28 outline-none"
      >
        <BookingSuccess
          referenceId={confirmation.referenceId}
          submittedAt={confirmation.submittedAt}
          onNewBooking={startNewBooking}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 rounded-3xl border border-border bg-card p-5 sm:p-8">
        <BookingProgress currentStep={step} />
      </div>

      <div
        ref={formRef}
        tabIndex={-1}
        className="card-shadow scroll-mt-28 rounded-3xl border border-border bg-card p-5 outline-none sm:p-10"
      >
        <FormProvider {...methods}>
          <form
            noValidate
            aria-busy={isProcessing}
            onChange={() => setSubmissionError("")}
            onSubmit={(event) => {
              event.preventDefault();

              if (isProcessing || submissionLock.current) {
                return;
              }

              if (step !== 3) {
                void nextStep();
                return;
              }

              void handleSubmit(
                onSubmit,
                (errors) => {
                  const invalidStep = (
                    [1, 2, 3] as const
                  ).find((item) =>
                    stepFields[item].some(
                      (field) => !!errors[field]
                    )
                  );

                  if (invalidStep && invalidStep !== step) {
                    changeStep(invalidStep);
                  }
                }
              )(event);
            }}
          >
            <input
              {...methods.register("website")}
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />
            <fieldset
              disabled={isProcessing}
              className="min-w-0 border-0 p-0"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    x: reduceMotion ? 0 : direction * 24,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: reduceMotion ? 1 : 0,
                    x: reduceMotion ? 0 : direction * -24,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                  }}
                >
                  {step === 1 && <PersonalDetails />}

                  {step === 2 && <BusinessDetails />}

                  {step === 3 && (
                    <div className="space-y-10">
                      <FinancingDetails />

                      <ApplicationReview
                        onEdit={changeStep}
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </fieldset>

            {submissionError && (
              <div
                role="alert"
                className="mt-8 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4"
              >
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />

                <div>
                  <p className="text-sm font-semibold text-destructive">
                    Submission could not be confirmed
                  </p>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {submissionError}
                  </p>

                  <p className="mt-2 text-xs text-muted-foreground">
                    Your form details have been preserved.
                    If the connection failed, verify whether
                    the enquiry was received before submitting again.
                  </p>
                </div>
              </div>
            )}

            {isProcessing && (
              <div
                role="status"
                className="mt-8 flex items-center gap-3 rounded-xl border bg-muted/40 p-4"
              >
                <Loader2 className="size-5 motion-safe:animate-spin text-primary" />

                <p className="text-sm text-muted-foreground">
                  Submitting your financing enquiry...
                </p>
              </div>
            )}

            <div className="mt-10 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={step === 1 || isProcessing}
                onClick={previousStep}
                className="h-12 rounded-xl"
              >
                <ArrowLeft className="size-4" />
                Previous
              </Button>

              <Button
                type="submit"
                size="lg"
                disabled={isProcessing}
                className="h-12 rounded-xl"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="size-4 motion-safe:animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    {step === 3
                      ? "Submit Enquiry"
                      : "Continue"}

                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </FormProvider>
      </div>

      <div className="mt-6 flex items-start justify-center gap-2 text-center text-xs leading-6 text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />

        <p>
          Demonstration environment. Please use sample
          information instead of sensitive personal data.
        </p>
      </div>
    </div>
  );
}