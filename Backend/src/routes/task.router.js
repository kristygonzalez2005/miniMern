import { Router } from "express";
import { getTaks, createTaks, updateTaks, deleteTaks } from "../controllers/task.controlle.js";

const router = Router();

router.get("/", getTaks);
router.post("/", createTaks);
router.put("/:id", updateTaks);
router.delete("/:id", deleteTaks);

export default router;
