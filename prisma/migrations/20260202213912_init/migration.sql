-- CreateTable
CREATE TABLE "QR" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "spotifyTrackId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QR_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "QR_code_key" ON "QR"("code");
