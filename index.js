const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');
const Game = require('./models/Game');
const gameRoutes =require('./routes/gameRoute');

const app = express(); // crea la app d express

app.use(cors()); //api para permitir peticiones de otros dominions
app.use(express.json());

//sincroniza modelo con la bd
sequelize.sync().then(() => {
    console.log('Modelos sincronizados');
});

//usa las rutas bajo el prefijo
app.use('/api',gameRoutes);
//inicia el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});