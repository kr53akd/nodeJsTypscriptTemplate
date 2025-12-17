import express from "express";
const router = express();
import user from "./users"

router.use("/user", user);

export default router;