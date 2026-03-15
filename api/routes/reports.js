import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { createReport, importCsv, getReports } from "../controllers/reportController.js";

const router = Router();

// כל הנתיבים פה דורשים להיות מחוברים (authJwt)
router.get("/", requireAuth, getReports);
router.post("/", requireAuth, createReport);
router.post("/upload-csv", requireAuth, importCsv);

export default router;