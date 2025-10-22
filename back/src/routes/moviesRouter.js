const {Router} = require("express");
const moviesController = require("../controllers/moviesController");
const moviesValidator = require ("../middlewares/moviesValidator");

const moviesRouter = Router(); 

moviesRouter.get("/movies",moviesController.getMovies);

moviesRouter.post("/movies",moviesValidator,moviesController.createMovie)



module.exports = moviesRouter