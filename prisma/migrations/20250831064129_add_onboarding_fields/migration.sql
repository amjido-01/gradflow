-- AlterTable
ALTER TABLE "public"."user" ADD COLUMN     "firstVisitAt" TIMESTAMP(3),
ADD COLUMN     "lastLoginAt" TIMESTAMP(3),
ADD COLUMN     "onboardingCompleted" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "onboardingData" JSONB,
ADD COLUMN     "onboardingStep" INTEGER NOT NULL DEFAULT 0;
