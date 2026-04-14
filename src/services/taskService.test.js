const { TaskService } = require("./taskService");
const { AppError } = require("../utils/appError");

describe("TaskService", () => {
  let taskRepository;
  let taskService;

  beforeEach(() => {
    taskRepository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    taskService = new TaskService(taskRepository);
  });

  describe("createTask", () => {
    it("creates a task through repository", async () => {
      const payload = { title: "New task", description: "desc", status: "PENDING" };
      const createdTask = { id: 1, ...payload };

      taskRepository.create.mockResolvedValue(createdTask);

      const result = await taskService.createTask(payload);

      expect(taskRepository.create).toHaveBeenCalledWith(payload);
      expect(result).toEqual(createdTask);
    });
  });

  describe("getAllTasks", () => {
    it("returns all tasks with filters", async () => {
      const filters = { status: "COMPLETED" };
      const tasks = [{ id: 1, title: "Done", status: "COMPLETED" }];

      taskRepository.findAll.mockResolvedValue(tasks);

      const result = await taskService.getAllTasks(filters);

      expect(taskRepository.findAll).toHaveBeenCalledWith(filters);
      expect(result).toEqual(tasks);
    });
  });

  describe("getTaskById", () => {
    it("returns a task when found", async () => {
      const task = { id: 1, title: "Task", status: "PENDING" };
      taskRepository.findById.mockResolvedValue(task);

      const result = await taskService.getTaskById(1);

      expect(taskRepository.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(task);
    });

    it("throws AppError when task is not found", async () => {
      taskRepository.findById.mockResolvedValue(null);

      await expect(taskService.getTaskById(999)).rejects.toMatchObject({
        message: "Task not found",
        statusCode: 404,
      });

      await expect(taskService.getTaskById(999)).rejects.toBeInstanceOf(AppError);
    });
  });

  describe("updateTask", () => {
    it("updates an existing task", async () => {
      const existingTask = { id: 1, title: "Task", status: "PENDING" };
      const payload = { title: "Updated task", status: "COMPLETED" };
      const updatedTask = { ...existingTask, ...payload };

      taskRepository.findById.mockResolvedValue(existingTask);
      taskRepository.update.mockResolvedValue(updatedTask);

      const result = await taskService.updateTask(1, payload);

      expect(taskRepository.findById).toHaveBeenCalledWith(1);
      expect(taskRepository.update).toHaveBeenCalledWith(1, payload);
      expect(result).toEqual(updatedTask);
    });

    it("throws AppError when trying to update missing task", async () => {
      taskRepository.findById.mockResolvedValue(null);

      await expect(taskService.updateTask(111, { title: "x" })).rejects.toMatchObject({
        message: "Task not found",
        statusCode: 404,
      });

      expect(taskRepository.update).not.toHaveBeenCalled();
    });
  });

  describe("deleteTask", () => {
    it("deletes an existing task", async () => {
      const existingTask = { id: 1, title: "Task", status: "PENDING" };
      const deletedTask = { id: 1, title: "Task", status: "PENDING" };

      taskRepository.findById.mockResolvedValue(existingTask);
      taskRepository.delete.mockResolvedValue(deletedTask);

      const result = await taskService.deleteTask(1);

      expect(taskRepository.findById).toHaveBeenCalledWith(1);
      expect(taskRepository.delete).toHaveBeenCalledWith(1);
      expect(result).toEqual(deletedTask);
    });

    it("throws AppError when trying to delete missing task", async () => {
      taskRepository.findById.mockResolvedValue(null);

      await expect(taskService.deleteTask(222)).rejects.toMatchObject({
        message: "Task not found",
        statusCode: 404,
      });

      expect(taskRepository.delete).not.toHaveBeenCalled();
    });
  });
});
