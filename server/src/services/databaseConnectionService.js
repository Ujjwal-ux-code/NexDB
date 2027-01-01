import mongoose from "mongoose";
import DatabaseConnection from "../models/DatabaseConnection.js";
import Project from "../models/Project.js";
import { encrypt } from "./cryptoService.js";

export const createDatabaseConnection = async ({
  name,
  uri,
  projectId,
  userId,
}) => {
 
  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    throw new Error("Invalid project ID");
  }

  const project = await Project.findOne({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    throw new Error("Project not found or access denied");
  }

  if (
    typeof uri !== "string" ||
    !/^mongodb(\+srv)?:\/\//i.test(uri.trim()) ||
    /\s/.test(uri.trim())
  ) {
    throw new Error("Invalid MongoDB connection string");
  }

  const encrypted = encrypt(uri.trim());

  const connection = await DatabaseConnection.create({
    name,
    provider: "mongodb",
    project: projectId,
    owner: userId,
    encryptedUri: encrypted.encryptedData,
    iv: encrypted.iv,
    authTag: encrypted.authTag,
    status: "disconnected",
  });

  return {
    id: connection._id,
    name: connection.name,
    provider: connection.provider,
    project: connection.project,
    status: connection.status,
    createdAt: connection.createdAt,
  };
};

export const getUserDatabaseConnections = async (userId) => {
  return await DatabaseConnection.find({ owner: userId })
    .select("-encryptedUri -iv -authTag")
    .populate("project", "name")
    .sort({ createdAt: -1 });
};

export const getDatabaseConnectionById = async (
  connectionId,
  userId
) => {
  if (!mongoose.Types.ObjectId.isValid(connectionId)) {
    throw new Error("Invalid connection ID");
  }

  const connection = await DatabaseConnection.findOne({
    _id: connectionId,
    owner: userId,
  }).select("-encryptedUri -iv -authTag");

  if (!connection) {
    throw new Error("Database connection not found");
  }

  return connection;
};

export const deleteDatabaseConnection = async (
  connectionId,
  userId
) => {
  if (!mongoose.Types.ObjectId.isValid(connectionId)) {
    throw new Error("Invalid connection ID");
  }

  const connection = await DatabaseConnection.findOneAndDelete({
    _id: connectionId,
    owner: userId,
  });

  if (!connection) {
    throw new Error("Database connection not found");
  }

  return {
    message: "Database connection deleted successfully",
  };
};