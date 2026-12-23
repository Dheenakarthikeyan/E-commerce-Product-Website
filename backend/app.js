import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "config/config.env") });

import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
const app = express();
/*Route*/
import product from "./router/productRouter.js";
import user from "./router/userRouter.js";
import orderRouter from "./router/orderRoutes.js";
import errorMiddleware from "./middleware/error.js";
import payments from "./router/paymentRouter.js";





import os from "os";

app.use(express.json());
app.use(cookieParser());
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: os.tmpdir(),
  })
);

app.use("/api/v1/", product);
app.use("/api/v1/", user);
app.use("/api/v1/", orderRouter);
app.use("/api/v1/", payments);



app.use(errorMiddleware);

export default app;