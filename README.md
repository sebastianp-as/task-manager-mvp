# Task Manager MVP

Task Manager API built with Express + Prisma, following Clean Architecture:

- Controller (HTTP layer)
- Service (business logic)
- Repository (database access)

Includes:

- Task CRUD
- Filter tasks by status
- Zod validation
- Global error handler
- Jest unit tests for `TaskService`

## Tech Stack

- Node.js
- Express
- Prisma
- PostgreSQL (Neon)
- Zod
- Jest

## Project Structure

```txt
src/
  app.js
  server.js
  config/
    prisma.js
  controllers/
    taskController.js
  middlewares/
    errorHandler.js
    validateRequest.js
  repositories/
    taskRepository.js
  routes/
    taskRoutes.js
  services/
    taskService.js
    taskService.test.js
  utils/
    appError.js
    asyncHandler.js
  validations/
    taskValidation.js
prisma/
  schema.prisma
```

## Prerequisites

- Node.js 18+ (recommended)
- npm
- PostgreSQL connection string in `.env`

## Environment Variables

Create or update `.env`:

```env
DATABASE_URL="postgresql://<user>:<password>@<host>/<db>?sslmode=require&channel_binding=require"
PORT=3000
```

## Install Dependencies

```bash
npm install
```

## Prisma Setup

Generate Prisma client:

```bash
npx prisma generate
```

Create and apply migration (first time or after schema changes):

```bash
npx prisma migrate dev --name init
```

## Run the App

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Health check:

- `GET /health`

## API Endpoints

Base URL: `http://localhost:3000/api/tasks`

- `POST /` - Create task
- `GET /` - Get all tasks
- `GET /?status=PENDING` - Filter by status
- `GET /:id` - Get task by id
- `PATCH /:id` - Update task
- `DELETE /:id` - Delete task

### Request Examples

Create task:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk and eggs","status":"PENDING"}'
```

Update task:

```bash
curl -X PATCH http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"COMPLETED"}'
```

## Run Tests

Run unit tests:

```bash
npm test
```

Current tests:

- `src/services/taskService.test.js` (unit tests with mocked repository)

## Validation and Error Handling

- All input is validated with Zod (`params`, `query`, `body`)
- Validation errors return `400`
- Missing resources return `404`
- Unexpected errors return `500`

## Prompts Used

These are the prompts used during setup/build in this workspace:

1. "Understand this project uses Clean Architecture with Express and Prisma. Always separate controllers, services, and repositories. Follow best practices for validation, error handling, and scalability."
2. "Create a Prisma schema for a Task model with:
   - id (auto increment)
   - title (string, required)
   - description (string, optional)
   - status (enum: PENDING, COMPLETED)
   - createdAt (default now)"
3. "apply this string connection to the database
   postgresql://neondb_owner:npg_Vqd6WObRQuB7@ep-patient-star-amhcgz6n-pooler.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
4. "Generate a complete CRUD for Task using Express and Prisma.
   Follow Clean Architecture:
   - Controller (HTTP layer)
   - Service (business logic)
   - Repository (database access)

   Include:
   - Create task
   - Get all tasks
   - Get task by id
   - Update task
   - Delete task
   - Filter tasks by status

   Also include:
   - Zod validation
   - Global error handler"
5. "Generate unit tests for Task service using Jest"

## Notes

- Keep credentials out of version control.
- Prefer adding new features by keeping strict Controller -> Service -> Repository flow.
