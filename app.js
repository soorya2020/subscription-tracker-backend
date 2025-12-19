import express from "express";
import cookieParser from "cookie-parser";
import { PORT } from "./config/env.js";
import subscriptionRouter from "./route/subscription.routes.js";
import userRouter from "./route/user.routes.js";
import authRouter from "./route/auth.routes.js";
import connectToDatabase from "./database/mogodb.js";
import errorMiddleware from "./middleware/error.middleware.js";
import arcjetMiddleware from "./middleware/arcjet.middleware.js";
import workflowRouter from "./route/workflow.router.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetMiddleware);

app.use("/api/v1/user", userRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/subscriptions", subscriptionRouter);
app.use("/api/v1/workflow", workflowRouter);

app.use(errorMiddleware);

app.listen(PORT, async () => {
  await connectToDatabase();
  console.log(`server running on http://localhost:${PORT}`);
});
