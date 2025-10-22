const app = require("./src/server");
const conDb = require("./src/config/conDB");

conDb()
  .then(() => {
    app.listen(3000, () => {
      console.log("Servidor escuchando en el puerto 3000");
    });
  })
  .catch((e) => {
    console.error("Error al conectar la BDD", e);
  });

