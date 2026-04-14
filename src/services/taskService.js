const { AppError } = require("../utils/appError");

class TaskService {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  async createTask(payload) {
    return this.taskRepository.create(payload);
  }

  async getAllTasks(filters) {
    return this.taskRepository.findAll(filters);
  }

  async getTaskById(id) {
    const task = await this.taskRepository.findById(id);

    if (!task) {
      throw new AppError("Task not found", 404);
    }

    return task;
  }

  async updateTask(id, payload) {
    await this.getTaskById(id);
    return this.taskRepository.update(id, payload);
  }

  async deleteTask(id) {
    await this.getTaskById(id);
    return this.taskRepository.delete(id);
  }
}

module.exports = { TaskService };
