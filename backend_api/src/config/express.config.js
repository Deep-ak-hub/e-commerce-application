const express = require("express");

const router = require("./router.config.js");
const ErrorHandler = require("../middlewares/error-handling.middleware.js");
const cors = require("cors");
const rateLimit = require("express-rate-limit")
const helmet = require("helmet")

const app = express();

app.use(cors());
const limiter = rateLimit({
  windowMs: 180000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
})

app.use(limiter)

app.use(helmet())

app.use(
  express.json({
    limit: "5mb",
  }),
);

app.use(
  express.urlencoded({
    limit: "5mb",
  }),
);

app.use("/api/v1", router);

app.get("/health", (req, res, next) => {
  res.status(200).send("Server is alive")
})

app.use((req, res, next) => {
  next({
    error: null,
    message: "not found",
    status: "NOT_FOUND_ERR",
  });
});

app.use(ErrorHandler);

module.exports = app;
