const moviesServices = require ("../services/moviesServices")


module.exports = {
    getMovies: async(req,res)=>{
        try{
        const response = await moviesServices.getMovies();
        res.status(200).json(response)
    }catch (error) {
        res.status(500).json({ message: error?.length? error.length: "Error al obtener los datos"})
    }
    },

    createMovie : async (req, res) => {
        try {
          const { body } = req;  
          await moviesServices.postCreateMovies(body); 

          res.status(201).json({ message: "Película creada con éxito" }); 
        } catch (error) {
          res.status(500).json({
            message: "Ha ocurrido un error: " + error, 
          });
        }
      }
      
};