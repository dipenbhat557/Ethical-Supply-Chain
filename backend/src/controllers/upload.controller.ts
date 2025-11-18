import { Request, Response } from "express";
import { uploadToIPFS, getIPFSUrl } from "../utils/ipfs.js";
import prisma from "../config/prisma.js";

export async function uploadCertificate(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const cid = await uploadToIPFS(req.file);
    const ipfsUrl = getIPFSUrl(cid);

    // Store metadata in database (optional)
    try {
      await prisma.certificate.create({
        data: {
          cid,
          originalName: req.file.originalname,
          uploadedBy: (req as any).userAddress || "unknown",
        },
      });
    } catch (dbError) {
      // Database optional, continue anyway
      console.log("Database optional, certificate stored locally only");
    }

    res.json({
      cid,
      url: ipfsUrl,
      originalName: req.file.originalname,
    });
  } catch (error: any) {
    console.error("Upload error:", error);
    res.status(500).json({ error: error.message || "Upload failed" });
  }
}

export async function getCertificate(req: Request, res: Response) {
  try {
    const { cid } = req.params;
    const certificate = await prisma.certificate.findUnique({
      where: { cid },
    });

    if (!certificate) {
      return res.status(404).json({ error: "Certificate not found" });
    }

    res.json({
      cid: certificate.cid,
      originalName: certificate.originalName,
      uploadedAt: certificate.uploadedAt,
      url: getIPFSUrl(cid),
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

