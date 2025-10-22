const express = require("express");
const indexRouter = require("./routes")
const cors = require("cors");
const morgan = require("morgan");


const app = express();

app.use(morgan("dev"))
app.use(cors());
app.use(express.json());

app.use(indexRouter);

module.exports = app;

