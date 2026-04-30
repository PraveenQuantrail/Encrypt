const {config} = require("dotenv");
config({path:".env"});



const { SECRET_KEY, SECRET_IV, ECNRYPTION_METHOD } = process.env


module.exports = {SECRET_IV,SECRET_KEY,ECNRYPTION_METHOD}



