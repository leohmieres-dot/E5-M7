const sequelize = require('./database');
const Producto = require('./producto');

async function ejecutarApp() {
  try {
    // Sincronizar (Crea la tabla si no existe)
    await sequelize.sync({ force: false }); 
    console.log('Conexión y sincronización exitosa.');

    // --- C: CREATE ---
    const nuevaLaptop = await Producto.create({ nombre: 'MacBook Air', precio: 999.99 });
    console.log('Producto creado:', nuevaLaptop.toJSON());

    // --- R: READ ---
    const listaProductos = await Producto.findAll();
    console.log('Todos los productos:', JSON.stringify(listaProductos, null, 2));

    // --- U: UPDATE ---
    await Producto.update({ precio: 1050.00 }, { 
      where: { id: nuevaLaptop.id } 
    });
    console.log('Producto actualizado.');

    // --- D: DELETE ---
    // await Producto.destroy({ where: { id: 1 } });

  } catch (error) {
    console.error('Error en el flujo:', error);
  } finally {
    await sequelize.close(); // Cerramos la conexión al terminar
  }
}

ejecutarApp();