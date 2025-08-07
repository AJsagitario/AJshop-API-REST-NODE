const express = require('express');
const router = express.Router(); //se crea el enrutador
const {getGames, createGame} = require('../controllers/gameController');

//define las rutas
router.get('/games',getGames);
router.post('/games',createGame);

module.exports=router;