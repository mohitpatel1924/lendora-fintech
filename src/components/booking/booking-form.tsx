"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Info,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  FormProvider,
  useForm,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";

import { BookingProgress } from "./booking-progress";
import { PersonalDetails } from "./personal-details";
import { BusinessDetails } from "./business-details";
import { FinancingDetails } from "./financing-details";
import { ApplicationReview } from "./application-review";

import { bookingSchema } from "@/lib/validations/booking";
import { bookingLimits } from "@/config/booking";

import {
  stepFields,
  type BookingStep,
  type BookingFormValues,
} from "@/types/booking";

interface BookingFormProps {
  initialProduct?: BookingFormValues["loanProduct"];
  initialAmount?: number;
}

export function BookingForm({
  initialProduct,
  initialAmount,
}: BookingFormProps) {
  const [step, setStep] = useState<BookingStep>(1);
  const [direction, setDirection] = useState(1);
  const [previewReady, setPreviewReady] = useState(false);

  const reduceMotion = useReducedMotion();
  const formRef = useRef<HTMLDivElement>(null);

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
      loanAmount:
        initialAmount ?? bookingLimits.defaultAmount,
      tenure: bookingLimits.defaultTenure,
      purpose: "",
      consent: false,
    },
  });

  const {
    trigger,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  function changeStep(nextStep: BookingStep) {
    setDirection(nextStep >= step ? 1 : -1);
    setStep(nextStep);
    setPreviewReady(false);

    formRef.current?.focus({
      preventScroll: true,
    });

    formRef.current?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  }

  async function nextStep() {
    const valid = await trigger(stepFields[step], {
      shouldFocus: true,
    });

    if (!valid) return;

    if (step === 1) changeStep(2);
    if (step === 2) changeStep(3);
  }

  function previousStep() {
    if (step === 3) changeStep(2);
    if (step === 2) changeStep(1);
  }

  function onSubmit() {
    setPreviewReady(true);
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
            onChange={() => setPreviewReady(false)}
            onSubmit={(event) => {
              if (step !== 3) {
                event.preventDefault();
                void nextStep();
                return;
              }

              void handleSubmit(
                onSubmit,
                (errors) => {
                  setPreviewReady(false);

                  const invalidStep = (
                    [1, 2, 3] as const
                  ).find((item) =>
                    stepFields[item].some(
                      (field) => !!errors[field]
                    )
                  );

                  if (
                    invalidStep &&
                    invalidStep !== step
                  ) {
                    changeStep(invalidStep);
                  }
                }
              )(event);
            }}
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

            {previewReady && (
              <div
                role="status"
                className="mt-8 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4"
              >
                <Info className="mt-0.5 size-5 shrink-0 text-primary" />

                <div>
                  <p className="text-sm font-semibold">
                    Your enquiry is ready
                  </p>

                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    All fields have passed validation.
                    This is a demonstration preview.
                    No enquiry has been submitted or
                    stored.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-10 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={step === 1 || isSubmitting}
                onClick={previousStep}
                className="h-12 rounded-xl"
              >
                <ArrowLeft className="size-4" />
                Previous
              </Button>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="h-12 rounded-xl"
              >
                {step === 3
                  ? "Validate Enquiry"
                  : "Continue"}

                <ArrowRight className="size-4" />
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