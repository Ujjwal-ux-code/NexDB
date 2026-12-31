
import express from "express";

import authenticate from "../middleware/authMiddleware.js";

import {
  create,
  getAll,
  getOne,
  update,
  remove,
} from "../controllers/projectController.js";

const router = express.Router();

router.use(authenticate);

router.post("/", create);

router.get("/", getAll);

router.get("/:projectId", getOne);

router.patch("/:projectId", update);

router.delete("/:projectId", remove);

export default router;
