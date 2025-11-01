import { Router } from "express";
import { getTest } from "./controller.js";

const router = Router();

router.get("/", getTest);

export default router;
