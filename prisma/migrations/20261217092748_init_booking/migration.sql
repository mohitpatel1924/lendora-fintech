-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('SUBMITTED', 'UNDER_REVIEW', 'CONTACTED', 'CLOSED');

-- CreateTable
CREATE TABLE "bookings" (
    "id" TEXT NOT NULL,
    "referenceId" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "businessType" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "businessDuration" TEXT NOT NULL,
    "monthlyRevenue" TEXT NOT NULL,
    "loanProduct" TEXT NOT NULL,
    "loanAmount" INTEGER NOT NULL,
    "tenure" INTEGER NOT NULL,
    "purpose" TEXT NOT NULL,
    "consent" BOOLEAN NOT NULL,
    "status" "BookingStatus" NOT NULL DEFAULT 'SUBMITTED',
    "emailSentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "bookings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "bookings_referenceId_key" ON "bookings"("referenceId");

-- CreateIndex
CREATE INDEX "bookings_email_idx" ON "bookings"("email");

-- CreateIndex
CREATE INDEX "bookings_status_idx" ON "bookings"("status");

-- CreateIndex
CREATE INDEX "bookings_createdAt_idx" ON "bookings"("createdAt");
