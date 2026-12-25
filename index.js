import express from "express";
import urlroutes from "./Routes/url.routes.js";
import redirectroutes from "./Routes/redirect.routes.js";
import healthRoutes from "./Routes/health.routes.js";
const app = express();

app.use(express.json());
app.use("/api/v1/urls", urlroutes);
app.use("/health", healthRoutes);
app.use("/", redirectroutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
