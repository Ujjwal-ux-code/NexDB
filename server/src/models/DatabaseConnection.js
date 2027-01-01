import mongoose from "mongoose";

const databaseConnectionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Connection name is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    provider: {
      type: String,
      enum: ["mongodb"],
      default: "mongodb",
      required: true,
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    encryptedUri: {
      type: String,
      required: true,
      select: false,
    },

    iv: {
      type: String,
      required: true,
      select: false,
    },

    authTag: {
      type: String,
      required: true,
      select: false,
    },

    status: {
      type: String,
      enum: ["connected", "disconnected", "error"],
      default: "disconnected",
    },

    lastConnectedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

databaseConnectionSchema.index(
  { project: 1, name: 1 },
  { unique: true }
);

const DatabaseConnection = mongoose.model(
  "DatabaseConnection",
  databaseConnectionSchema
);

export default DatabaseConnection;