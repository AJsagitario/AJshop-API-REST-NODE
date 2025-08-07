const {Sequelize} = require ('sequelize');

//crear conexion
const sequelize = new Sequelize('ajSTORE','root','',{
    host: 'localhost',
    dialect: 'mysql'
});

//verificar la coneexion
sequelize.authenticate()
    .then(() => console.log('Conexion exitoso'))
    .catch((error) => console.error('error de conexion',error));
    
module.exports=sequelize;