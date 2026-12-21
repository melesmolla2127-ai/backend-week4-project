import express from "express";
import {
  getItems,
  getItem,
  addItem,
  editItem,
  claimReportedItem,
  removeItem,
  getSummary
} from "../controllers/itemController.js";
import validateItem from "../middleware/validateItem.js";
import validateId from "../middleware/validateId.js";
import demoGuard from "../middleware/demoGuard.js";

const router = express.Router();

router.get("/", getItems);
router.get("/summary", getSummary);
router.get("/:id", validateId, getItem);
router.post("/", validateItem, addItem);
router.patch("/:id", validateId, validateItem, editItem);
router.patch("/:id/claim", validateId, claimReportedItem);
router.delete("/:id", validateId, demoGuard, removeItem);

export default router;
