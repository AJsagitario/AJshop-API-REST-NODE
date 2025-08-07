const Game=require('../models/Game');

//obtener todos los games
const getGames = async (req , res) => {
    try {  //busca todo los game en la bd
        const games = await Game.findAll();
        res.json(games); // resultado en form json
    }catch (error) {
        res.status(500).json({error: error.message});
    }
};

//crear juego
const createGame = async (req, res) => {
    try { // crea un juego con los datos del body
        const newGame=await Game.create(req.body);
        res.status(201).json(newGame);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
};

module.exports = {getGames, createGame};