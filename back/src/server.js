const express = require("express");
const indexRouter = require("./routes")
const cors = require("cors");
const morgan = require("morgan");



const app = express();

app.use(morgan("dev"))
app.use(cors());


const FRONTEND_URL = 'https://verflix-nine.vercel.app'; 


app.use(cors({
  origin: FRONTEND_URL, 
  methods: ['GET', 'POST', 'PUT', 'DELETE'] 
}));

app.use(express.json());

app.use(indexRouter);

module.exports = app;

