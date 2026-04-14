const { prisma } = require("../config/prisma");

class TaskRepository {
  async create(data) {
    return prisma.task.create({ data });
  }

  async findAll(filters = {}) {
    const where = {};

    if (filters.status) {
      where.status = filters.status;
    }

    return prisma.task.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id) {
    return prisma.task.findUnique({
      where: { id },
    });
  }

  async update(id, data) {
    return prisma.task.update({
      where: { id },
      data,
    });
  }

  async delete(id) {
    return prisma.task.delete({
      where: { id },
    });
  }
}

module.exports = { TaskRepository };
