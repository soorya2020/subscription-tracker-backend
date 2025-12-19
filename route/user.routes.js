import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controllers.js";
import { authorize } from "../middleware/authorize.middleware.js";
const userRouter = Router();

userRouter.get("/", authorize, getUsers);

userRouter.get("/:id", authorize, getUser);

userRouter.post("/", (req, res) => {
  res.send({ title: "create new user" });
});

userRouter.put("/:id", (req, res) => {
  res.send({ title: "edit user" });
});

userRouter.delete("/:id", (req, res) => {
  res.send({ title: "delete user" });
});

export default userRouter;
