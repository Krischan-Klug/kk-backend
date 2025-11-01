import type { Request, Response } from "express";
import { getTestData } from "./service.js";

export async function getTest(_req: Request, res: Response): Promise<Response> {
  const result = await getTestData();
  return res.json(result);
}
