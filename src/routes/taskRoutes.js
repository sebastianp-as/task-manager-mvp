const express = require("express");
const { TaskController } = require("../controllers/taskController");
const { TaskService } = require("../services/taskService");
const { TaskRepository } = require("../repositories/taskRepository");
const { asyncHandler } = require("../utils/asyncHandler");
const { validateRequest } = require("../middlewares/validateRequest");
const {
  createTaskSchema,
  updateTaskSchema,
  taskIdParamSchema,
  taskQuerySchema,
} = require("../validations/taskValidation");

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

const router = express.Router();

router.post(
  "/",
  validateRequest({ body: createTaskSchema }),
  asyncHandler(taskController.createTask)
);

router.get(
  "/",
  validateRequest({ query: taskQuerySchema }),
  asyncHandler(taskController.getAllTasks)
);

router.get(
  "/:id",
  validateRequest({ params: taskIdParamSchema }),
  asyncHandler(taskController.getTaskById)
);

router.patch(
  "/:id",
  validateRequest({ params: taskIdParamSchema, body: updateTaskSchema }),
  asyncHandler(taskController.updateTask)
);

router.delete(
  "/:id",
  validateRequest({ params: taskIdParamSchema }),
  asyncHandler(taskController.deleteTask)
);

module.exports = { taskRoutes: router };
