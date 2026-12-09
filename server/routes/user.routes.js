import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

// Create a new user
router.route("/api/users")
  .post(userCtrl.create)
  .get(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.list);

// Operations on a specific user
router.route("/api/users/:userId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.remove);

// Load the user profile by ID
router.param("userId", userCtrl.userByID);

export default router;

