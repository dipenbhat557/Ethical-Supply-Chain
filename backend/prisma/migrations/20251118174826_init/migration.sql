-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "role" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Shipment" (
    "id" TEXT NOT NULL,
    "onChainId" BIGINT NOT NULL,
    "supplierAddress" TEXT NOT NULL,
    "manufacturerAddress" TEXT NOT NULL,
    "material" TEXT NOT NULL,
    "quantity" BIGINT NOT NULL,
    "cid" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Shipment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Audit" (
    "id" TEXT NOT NULL,
    "shipmentId" TEXT NOT NULL,
    "auditorAddress" TEXT NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "penaltyAmount" BIGINT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Audit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Certificate" (
    "id" TEXT NOT NULL,
    "cid" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "filePath" TEXT,
    "uploadedBy" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Certificate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_address_key" ON "User"("address");

-- CreateIndex
CREATE UNIQUE INDEX "Shipment_onChainId_key" ON "Shipment"("onChainId");

-- CreateIndex
CREATE INDEX "Shipment_supplierAddress_idx" ON "Shipment"("supplierAddress");

-- CreateIndex
CREATE INDEX "Shipment_manufacturerAddress_idx" ON "Shipment"("manufacturerAddress");

-- CreateIndex
CREATE INDEX "Shipment_status_idx" ON "Shipment"("status");

-- CreateIndex
CREATE INDEX "Audit_shipmentId_idx" ON "Audit"("shipmentId");

-- CreateIndex
CREATE INDEX "Audit_auditorAddress_idx" ON "Audit"("auditorAddress");

-- CreateIndex
CREATE UNIQUE INDEX "Certificate_cid_key" ON "Certificate"("cid");

-- AddForeignKey
ALTER TABLE "Shipment" ADD CONSTRAINT "Shipment_supplierAddress_fkey" FOREIGN KEY ("supplierAddress") REFERENCES "User"("address") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Shipment" ADD CONSTRAINT "Shipment_manufacturerAddress_fkey" FOREIGN KEY ("manufacturerAddress") REFERENCES "User"("address") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Audit" ADD CONSTRAINT "Audit_shipmentId_fkey" FOREIGN KEY ("shipmentId") REFERENCES "Shipment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
