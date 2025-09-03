const conectarDB = require('../config/db'); 

// db.getCollection('clientes').find({}); 

// console.log(clientes); 

db.getCollection('clientes').find({}, { _id: 1 }); 

console.log(`clientes`);
