import { Router } from "express";
import { uploadCertificate, getCertificate } from "../controllers/upload.controller.js";
import {
  getShipment,
  getSupplierShipments,
  getManufacturerShipments,
  indexShipment,
} from "../controllers/shipment.controller.js";
import { getUser, registerUser } from "../controllers/user.controller.js";
import { upload } from "../middleware/upload.middleware.js";

const router = Router();

// User routes
router.get("/users/:address", getUser);
router.post("/users/register", registerUser);

// Upload routes
router.post("/upload", upload.single("file"), uploadCertificate);
router.get("/certificates/:cid", getCertificate);

// Shipment routes
router.get("/shipments/:id", getShipment);
router.get("/suppliers/:address/shipments", getSupplierShipments);
router.get("/manufacturers/:address/shipments", getManufacturerShipments);
router.post("/shipments/index", indexShipment);

export default router;

