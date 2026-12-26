import { ApiError } from "../utils/api-error";
import { Task } from "./task.model";

export const getTasks = async (filters: any) => {
  const tasks = await Task.find(filters)
    .sort({
      status: 1,
      dueDate: -1,
      createdAt: -1,
    })
    .populate("relatedLead", "name email company phone")
    .populate("relatedContact", "name email company phone");

  return { tasks, message: "Tasks fetched successfully" };
};

export const createTask = async (ownerId: string, payload: any) => {
  const task = await Task.create({ ...payload, owner: ownerId });
  return { task, message: "Task created successfully" };
};

export const updateTask = async (
  ownerId: string,
  taskId: string,
  payload: any,
) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, owner: ownerId },
    payload,
    { new: true, runValidators: true },
  );
  if (!task) {
    throw new ApiError(404, "No Task Found");
  }
  return { task, message: "Task updated successfully" };
};

export const deleteTask = async (ownerId: string, taskId: string) => {
  const task = await Task.findOneAndDelete({ _id: taskId, owner: ownerId });
  if (!task) {
    throw new ApiError(404, "No Task Found");
  }
  return { message: "Task deleted successfully" };
};
