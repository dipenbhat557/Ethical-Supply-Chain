import { Request, Response } from "express";
import { getContract } from "../utils/contract.js";
import prisma from "../config/prisma.js";

export async function getShipment(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const contract = await getContract();
    
    const shipment = await contract.getShipment(id);
    
    // Also check database cache
    const cached = await prisma.shipment.findUnique({
      where: { onChainId: BigInt(id) },
      include: {
        supplier: true,
        manufacturer: true,
        audits: true,
      },
    });

    res.json({
      id: shipment.id.toString(),
      supplier: shipment.supplier,
      manufacturer: shipment.manufacturer,
      material: shipment.material,
      quantity: shipment.quantity.toString(),
      cid: shipment.cid,
      timestamp: new Date(Number(shipment.timestamp) * 1000),
      status: shipment.status,
      cached,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSupplierShipments(req: Request, res: Response) {
  try {
    const { address } = req.params;
    const contract = await getContract();
    
    const shipmentIds = await contract.getSupplierShipments(address);
    const shipments = await Promise.all(
      shipmentIds.map(async (id: bigint) => {
        return await contract.getShipment(id);
      })
    );

    res.json(
      shipments.map((s: any) => ({
        id: s.id.toString(),
        supplier: s.supplier,
        manufacturer: s.manufacturer,
        material: s.material,
        quantity: s.quantity.toString(),
        cid: s.cid,
        timestamp: new Date(Number(s.timestamp) * 1000),
        status: s.status,
      }))
    );
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getManufacturerShipments(req: Request, res: Response) {
  try {
    const { address } = req.params;
    const contract = await getContract();
    
    const shipmentIds = await contract.getManufacturerShipments(address);
    const shipments = await Promise.all(
      shipmentIds.map(async (id: bigint) => {
        return await contract.getShipment(id);
      })
    );

    res.json(
      shipments.map((s: any) => ({
        id: s.id.toString(),
        supplier: s.supplier,
        manufacturer: s.manufacturer,
        material: s.material,
        quantity: s.quantity.toString(),
        cid: s.cid,
        timestamp: new Date(Number(s.timestamp) * 1000),
        status: s.status,
      }))
    );
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function indexShipment(req: Request, res: Response) {
  try {
    const { shipmentId } = req.body;
    const contract = await getContract();
    
    const shipment = await contract.getShipment(shipmentId);
    
    // Upsert in database
    await prisma.shipment.upsert({
      where: { onChainId: BigInt(shipmentId) },
      update: {
        status: ["Created", "AuditedPass", "AuditedFail"][Number(shipment.status)],
        updatedAt: new Date(),
      },
      create: {
        onChainId: BigInt(shipmentId),
        supplierAddress: shipment.supplier,
        manufacturerAddress: shipment.manufacturer,
        material: shipment.material,
        quantity: BigInt(shipment.quantity.toString()),
        cid: shipment.cid,
        status: ["Created", "AuditedPass", "AuditedFail"][Number(shipment.status)],
        timestamp: new Date(Number(shipment.timestamp) * 1000),
      },
    });

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

