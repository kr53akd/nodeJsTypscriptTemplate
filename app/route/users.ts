import {Router} from "express";
import { createHandler, readHandler, readSingle, updateSingle } from "../handler/user/handler";

const route = Router();

route.post("/create", createHandler);
route.get("/list", readHandler);
route.get("/:id", readSingle);
route.patch("/:id", updateSingle)

export default route;