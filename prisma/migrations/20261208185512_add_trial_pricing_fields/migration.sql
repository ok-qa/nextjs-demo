-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN "postTrialBillingCycle" TEXT;
ALTER TABLE "Subscription" ADD COLUMN "postTrialPrice" REAL;
ALTER TABLE "Subscription" ADD COLUMN "trialPrice" REAL;
