
import Project from "../models/Project.js";

export const createProject = async (userId, projectData) => {
  const { name, description } = projectData;

  const project = await Project.create({
    name,
    description,
    owner: userId,
  });

  return project;
};

export const getUserProjects = async (userId) => {
  return await Project.find({ owner: userId })
    .sort({ createdAt: -1 });
};

export const getProjectById = async (userId, projectId) => {
  const project = await Project.findOne({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    const error = new Error("Project not found");
    error.statusCode = 404;
    throw error;
  }

  return project;
};

export const updateProject = async (
  userId,
  projectId,
  updates
) => {
  const allowedUpdates = {};

  if (updates.name !== undefined) {
    allowedUpdates.name = updates.name;
  }

  if (updates.description !== undefined) {
    allowedUpdates.description = updates.description;
  }

  if (Object.keys(allowedUpdates).length === 0) {
    const error = new Error("No valid fields provided for update");
    error.statusCode = 400;
    throw error;
  }

  const project = await Project.findOneAndUpdate(
    {
      _id: projectId,
      owner: userId,
    },
    allowedUpdates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!project) {
    const error = new Error("Project not found");
    error.statusCode = 404;
    throw error;
  }

  return project;
};

export const deleteProject = async (userId, projectId) => {
  const project = await Project.findOneAndDelete({
    _id: projectId,
    owner: userId,
  });

  if (!project) {
    const error = new Error("Project not found");
    error.statusCode = 404;
    throw error;
  }

  return project;
};
