const rl = require('../config/rl');  // ya no creas un nuevo readline

const {
  crearCliente,
  listarClientes,
  actualizarCliente,
  eliminarCliente,
  buscarclientePorCredenciales
} = require('../controllers/clienteController');



function menuClientes(callbackVolver) {
  console.clear();
  console.log("=============================");
  console.log("   👥 CRUD DE CLIENTES");
  console.log("=============================");
  console.log("1) Crear cliente");
  console.log("2) Listar clientes");
  console.log("3) Actualizar contraseña");
  console.log("4) Eliminar cliente");
  console.log("5) Listar clientes por nombre");
  console.log("6) Gestionar propuestas");
  console.log("7) Gestionar proyectos");
  console.log("8) Gestionar contratos");
  console.log("9) Volver al menú principal");

  rl.question("\nSeleccione una opción [1-8]: ", (opcion) => {
    if (opcion === "1") {
      rl.question("Nombre: ", (nombre) => {
        rl.question("Contraseña: ", async (contrasena) => {
          await crearCliente(nombre, contrasena);
          setTimeout(() => menuClientes(callbackVolver), 2000);
        });
      });
    } else if (opcion === "2") {
      listarClientes();
      setTimeout(() => menuClientes(callbackVolver), 2000);
    } else if (opcion === "3") {
      rl.question("Nombre del cliente a actualizar: ", (nombre) => {
        rl.question("Nueva contraseña: ", async (contrasena) => {
          await actualizarCliente(nombre, contrasena);
          setTimeout(() => menuClientes(callbackVolver), 2000);
        });
      });
    } else if (opcion === "4") {
      rl.question("Nombre del cliente a eliminar: ", async (nombre) => {
        await eliminarCliente(nombre);
        setTimeout(() => menuClientes(callbackVolver), 2000);
      });
    } else if (opcion === "5") { console.log("hp")
      rl.question("Nombre del cliente a buscar: ", async (nombre) => {
        await buscarclientePorCredenciales(nombre);
        setTimeout(() => menuClientes(callbackVolver), 5000);
      });
    } else if (opcion === "6") {
  const { menuPropuestas } = require('./propuestasView');
  menuPropuestas(() => menuClientes(callbackVolver)); // o menuUsuarios
} else if (opcion === "7") {
  const { menuProyectos } = require('./proyectosView');
  menuProyectos(() => menuClientes(callbackVolver)); // o menuUsuarios
} else if (opcion === "8") {
  const { menuContratos } = require('./contratosView');
  menuContratos(() => menuClientes(callbackVolver)); // o menuUsuarios
} else if (opcion === "9") {
  callbackVolver();
}
 else {
      console.log("\n❌ Opción inválida");
      setTimeout(() => menuClientes(callbackVolver), 1500);
    }
  });
}

module.exports = { menuClientes };
