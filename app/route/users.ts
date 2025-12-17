import {Router} from "express";
import { createHandler, readHandler } from "../handler/user/handler";

const route = Router();

route.post("/create", createHandler);
route.get("/list", readHandler)

export default route;