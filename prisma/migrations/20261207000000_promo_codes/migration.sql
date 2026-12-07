CREATE TYPE "PromoDiscountType" AS ENUM ('PERCENTAGE', 'FIXED');

CREATE TABLE "PromoCode" (
    "id" SERIAL NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "discountType" "PromoDiscountType" NOT NULL,
    "discountValue" DECIMAL(10,2) NOT NULL,
    "expiresAt" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "PromoCode_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "Booking"
ADD COLUMN "originalTotalAmount" DECIMAL(10,2),
ADD COLUMN "discountAmount" DECIMAL(10,2) NOT NULL DEFAULT 0,
ADD COLUMN "appliedPromoCode" VARCHAR(50),
ADD COLUMN "promoCodeId" INTEGER;

CREATE UNIQUE INDEX "PromoCode_code_key" ON "PromoCode"("code");
CREATE INDEX "PromoCode_isActive_isDeleted_idx" ON "PromoCode"("isActive", "isDeleted");
CREATE INDEX "Booking_promoCodeId_contactEmail_status_idx" ON "Booking"("promoCodeId", "contactEmail", "status");

ALTER TABLE "Booking" ADD CONSTRAINT "Booking_promoCodeId_fkey"
FOREIGN KEY ("promoCodeId") REFERENCES "PromoCode"("id") ON DELETE SET NULL ON UPDATE CASCADE;
