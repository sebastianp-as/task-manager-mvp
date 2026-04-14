require("dotenv").config();
const { app } = require("./app");
const { prisma } = require("./config/prisma");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await prisma.$connect();
    app.listen(PORT, () => {
      // Keep startup logs minimal and explicit.
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
