ALTER TABLE "Debt"
  ADD COLUMN "reminderEnabled" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "reminderOffsetDays" INTEGER,
  ADD COLUMN "reminderDate" TIMESTAMP(3),
  ADD COLUMN "reminderTime" TEXT,
  ADD COLUMN "reminderMessage" TEXT;

CREATE INDEX "Debt_userId_reminderEnabled_idx" ON "Debt"("userId", "reminderEnabled");
