const { z } = require("zod");

const taskStatusEnum = z.enum(["PENDING", "COMPLETED"]);

const taskIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().optional(),
  status: taskStatusEnum.optional(),
});

const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1, "Title cannot be empty").optional(),
    description: z.string().trim().optional().nullable(),
    status: taskStatusEnum.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided for update",
  });

const taskQuerySchema = z.object({
  status: taskStatusEnum.optional(),
});

module.exports = {
  createTaskSchema,
  updateTaskSchema,
  taskIdParamSchema,
  taskQuerySchema,
};
