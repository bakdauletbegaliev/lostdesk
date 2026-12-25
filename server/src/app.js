import express from "express";
import path from "node:path";

import itemsRouter from "./routes/items.js";
import { logger } from "./middleware/logger.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static(path.resolve("../client")));

app.use("/api/items", itemsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;