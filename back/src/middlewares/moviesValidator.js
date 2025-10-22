module.exports = (req, res, next) => {
    const { title, year, director, duration, genres, rate, poster } = req.body;
  
    if (
        !title || 
        !year || 
        !director ||
         !duration || 
         !genres[0] || 
         !rate || 
         !poster) {
            return res.status(400).json({
                message: " Todos los datos de una película son necesarios para su creación"
            })
        
        }
    next();
  };
  