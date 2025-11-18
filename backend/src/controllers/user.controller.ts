import { Request, Response } from "express";
import { getContract } from "../utils/contract.js";
import prisma from "../config/prisma.js";

export async function getUser(req: Request, res: Response) {
  try {
    const { address } = req.params;
    const contract = await getContract();
    
    const participant = await contract.getParticipant(address);
    
    // Also check database
    let user = null;
    try {
      user = await prisma.user.findUnique({
        where: { address: address.toLowerCase() },
      });

      if (!user && participant.role !== 0) {
        // Create user in database if not exists
        user = await prisma.user.create({
          data: {
            address: address.toLowerCase(),
            role: ["None", "Supplier", "Manufacturer", "Auditor"][Number(participant.role)],
            name: participant.name || "",
          },
        });
      }
    } catch (dbError) {
      // Database optional, continue with mock data
      console.log("Database connection optional, using mock data only");
    }

    res.json({
      address: participant.role ? address : null,
      role: ["None", "Supplier", "Manufacturer", "Auditor"][Number(participant.role)],
      name: participant.name,
      stake: participant.stake.toString(),
      active: participant.active,
      db: user,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function registerUser(req: Request, res: Response) {
  try {
    const { address, name, email, role } = req.body;
    
    const user = await prisma.user.upsert({
      where: { address: address.toLowerCase() },
      update: {
        name,
        email,
        role,
        updatedAt: new Date(),
      },
      create: {
        address: address.toLowerCase(),
        name,
        email,
        role,
      },
    });

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

