import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Application } from "express";
import config from "./config";
import apiRouter from "./routes";
import { globalErrorHandler, notFoundHandler } from "./shared/middlewares/globalErrorHandler";

const app: Application = express();

app.set("trust proxy", 1); // behind Vercel's proxy, so secure cookies work
app.use(
  cors({
    origin: config.origins,
    credentials: true, // lets the browser send the refresh-token cookie
    optionsSuccessStatus: 200,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.send({ success: true, message: "Probash Server is Running" });
});

app.use("/api/v1", apiRouter);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
