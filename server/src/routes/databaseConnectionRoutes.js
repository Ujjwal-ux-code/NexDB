import express from "express";

import {
  createConnection,
  getConnections,
  getConnectionById,
  deleteConnection,
} from "../controllers/databaseConnectionController.js";

import authenticate  from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticate);

router.post("/", createConnection);

router.get("/", getConnections);

router.get("/:connectionId", getConnectionById);

router.delete("/:connectionId", deleteConnection);

export default router;