import {
  createDatabaseConnection,
  getUserDatabaseConnections,
  getDatabaseConnectionById,
  deleteDatabaseConnection,
} from "../services/databaseConnectionService.js";

export const createConnection = async (req, res, next) => {
  try {
    const { name, uri, projectId } = req.body;

    const connection = await createDatabaseConnection({
      name,
      uri,
      projectId,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Database connection created successfully",
      data: connection,
    });
  } catch (error) {
    next(error);
  }
};

export const getConnections = async (req, res, next) => {
  try {
    const connections = await getUserDatabaseConnections(req.user.id);

    res.status(200).json({
      success: true,
      data: connections,
    });
  } catch (error) {
    next(error);
  }
};

export const getConnectionById = async (req, res, next) => {
  try {
    const connection = await getDatabaseConnectionById(
      req.params.connectionId,
      req.user.id
    );

    res.status(200).json({
      success: true,
      data: connection,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteConnection = async (req, res, next) => {
  try {
    const result = await deleteDatabaseConnection(
      req.params.connectionId,
      req.user.id
    );

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};