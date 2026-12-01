CREATE TABLE "CalculatorLead" (
    "id" SERIAL NOT NULL,
    "fullName" VARCHAR(120) NOT NULL,
    "email" VARCHAR(254) NOT NULL,
    "contactNumber" VARCHAR(30) NOT NULL,
    "calculator" VARCHAR(40) NOT NULL DEFAULT 'taiwanese',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CalculatorLead_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CalculatorLead_email_idx" ON "CalculatorLead"("email");
CREATE INDEX "CalculatorLead_createdAt_idx" ON "CalculatorLead"("createdAt");
