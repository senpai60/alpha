import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import router from "./routes.js";
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use("/api", router);
export default app;
