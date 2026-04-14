class TaskController {
  constructor(taskService) {
    this.taskService = taskService;
  }

  createTask = async (req, res) => {
    const task = await this.taskService.createTask(req.validated.body);
    return res.status(201).json({
      success: true,
      data: task,
    });
  };

  getAllTasks = async (req, res) => {
    const tasks = await this.taskService.getAllTasks(req.validated.query);
    return res.status(200).json({
      success: true,
      data: tasks,
    });
  };

  getTaskById = async (req, res) => {
    const task = await this.taskService.getTaskById(req.validated.params.id);
    return res.status(200).json({
      success: true,
      data: task,
    });
  };

  updateTask = async (req, res) => {
    const task = await this.taskService.updateTask(
      req.validated.params.id,
      req.validated.body
    );

    return res.status(200).json({
      success: true,
      data: task,
    });
  };

  deleteTask = async (req, res) => {
    await this.taskService.deleteTask(req.validated.params.id);

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  };
}

module.exports = { TaskController };
