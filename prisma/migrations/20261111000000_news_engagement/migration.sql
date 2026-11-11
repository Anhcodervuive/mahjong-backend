CREATE TABLE "NewsLike" (
    "articleSlug" TEXT NOT NULL,
    "visitorId" VARCHAR(64) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NewsLike_pkey" PRIMARY KEY ("articleSlug","visitorId")
);

CREATE TABLE "NewsComment" (
    "id" SERIAL NOT NULL,
    "articleSlug" TEXT NOT NULL,
    "visitorId" VARCHAR(64) NOT NULL,
    "body" VARCHAR(2000) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NewsComment_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "NewsLike_articleSlug_idx" ON "NewsLike"("articleSlug");
CREATE INDEX "NewsComment_articleSlug_createdAt_idx" ON "NewsComment"("articleSlug", "createdAt");
