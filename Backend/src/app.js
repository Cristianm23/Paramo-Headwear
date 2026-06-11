const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");

const authRoutes = require("./modules/auth/auth.routes");

const logger = require("./config/logger");

const app = express();

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(compression());

app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend Páramo Headwear funcionando 🚀",
  });
});

module.exports = app;

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
