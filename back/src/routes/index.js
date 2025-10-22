const {Router} = require("express");
// const { getMovies } = require("../controllers/moviesController");
const moviesRouter = require("./moviesRouter");
// const moviesController = require("../controllers/moviesController");

const indexRouter = Router(); 

indexRouter. get("/", (req, res) =>{
    res.send("Hola nuestra primera API")

})

indexRouter.use(moviesRouter)

// indexRouter.get("/movies",moviesController.getMovies);



module.exports = indexRouter;