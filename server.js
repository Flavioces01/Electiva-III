const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname)));


app.post('/registro', (req, res) => {
  const { Nombre, Correo, password, cpassword } = req.body;

  
  if (!Nombre || !Correo || !password || !cpassword) {
    return res.status(400).send('Todos los campos son obligatorios.');
  }
  if (password !== cpassword) {
    return res.status(400).send('Las contraseñas no coinciden.');
  }

 
  res.send('¡Registro exitoso!');
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});