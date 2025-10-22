// const { getMovies } = require("../controllers/moviesController");
const Movie = require("../models/movie");

// class MovieClass {
//   constructor({ title, year, director, duration, genre, rate, poster }) {
//     if(!title || !director || !poster){
//     throw new Error("Las propiedades 'title', 'poster' y 'director' son obligatorias")
//     }
//   this.title = title;
//   this.year = year;
//   this.director = director;
//   this.duration = duration;
//   this.genre = genre;
//   this.rate = rate;
//   this.poster = poster;
//   }
// }
module.exports = {
    getMovies: async()=>{
        
    try{

      const moviesList = await Movie.find();

    // const movies = moviesList.map(movie => new MovieClass(movie));
    return moviesList;
  }catch (error) {
    console.error ("Create movie error:", error); 
    throw error; 
} 
},
async postCreateMovies(movie){
  try {
    const newMovie = Movie.create(movie);
    return newMovie;
  } catch (e) {
    console.error("error", e);
    throw e;
  }
},
};