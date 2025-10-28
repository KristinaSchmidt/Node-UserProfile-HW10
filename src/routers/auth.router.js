import { Router } from "express";
import authenticate, { authorizeRole } from "../middleware/auth.js";
import {
  registerController,
  loginController,
  changeEmailController,
  deleteAccountController,
  updateRoleController,
  refreshTokenController,
} from "../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);

authRouter.post("/change-email", authenticate, changeEmailController);
authRouter.delete("/delete-account", authenticate, deleteAccountController);

authRouter.patch("/update-role", authenticate, authorizeRole("admin"), updateRoleController);

authRouter.post("/refresh-token", authenticate, refreshTokenController);

export default authRouter;
