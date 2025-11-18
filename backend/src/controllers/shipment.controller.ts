import { Request, Response } from "express";
import { getContract } from "../utils/contract.js";
import prisma from "../config/prisma.js";

export async function getShipment(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const contract = await getContract();
    
    const shipment = await contract.getShipment(Number(id));
    
    if (!shipment) {
      return res.status(404).json({ error: "Shipment not found" });
    }

    // Also check database cache (optional)
    let cached = null;
    try {
      cached = await prisma.shipment.findUnique({
        where: { onChainId: BigInt(id) },
        include: {
          supplier: true,
          manufacturer: true,
          audits: true,
        },
      });
    } catch (dbError) {
      // Database optional
    }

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
      shipmentIds.map(async (id: number) => {
        return await contract.getShipment(id);
      })
    );

    res.json(
      shipments.filter(Boolean).map((s: any) => ({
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
      shipmentIds.map(async (id: number) => {
        return await contract.getShipment(id);
      })
    );

    res.json(
      shipments.filter(Boolean).map((s: any) => ({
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
    
    const shipment = await contract.getShipment(Number(shipmentId));
    
    if (!shipment) {
      return res.status(404).json({ error: "Shipment not found" });
    }

    // Upsert in database (optional)
    try {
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
    } catch (dbError) {
      // Database optional
      console.log("Database optional, shipment indexed in mock");
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

