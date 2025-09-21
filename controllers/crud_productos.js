// controllers/crud_productos.js
import { conectar } from '../models/db_conectar.js';
import { promisify } from 'util';

// Promisificamos conectar.query para poder usar async/await
const query = promisify(conectar.query).bind(conectar);

// LISTAR
export async function listar(req, res) {
  try {
    const sql = `
      SELECT p.idProducto, p.producto, p.Descripcion,
             p.precio_costo, p.precio_venta, p.existencia,
             p.idMarca, m.marca
      FROM Productos p
      LEFT JOIN Marcas m ON m.idMarca = p.idMarca
      ORDER BY p.idProducto DESC
    `;
    const productos = await query(sql);
    res.render('Productos/index', { productos, msg: req.query.msg || '' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al listar productos');
  }
}

// FORM NUEVO
export async function formNuevo(req, res) {
  try {
    const marcas = await query('SELECT idMarca, marca FROM Marcas ORDER BY marca');
    res.render('Productos/form', {
      titulo: 'Nuevo producto',
      action: '/productos',
      method: 'POST',
      marcas,
      data: { producto:'', idMarca:'', Descripcion:'', precio_costo:'', precio_venta:'', existencia:'' }
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al cargar formulario');
  }
}

// CREAR
export async function crear(req, res) {
  try {
    const { producto, idMarca, Descripcion, precio_costo, precio_venta, existencia } = req.body;
    const sql = `
      INSERT INTO Productos (producto, idMarca, Descripcion, precio_costo, precio_venta, existencia)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await query(sql, [producto, idMarca, Descripcion, precio_costo, precio_venta, existencia]);
    res.redirect('/productos?msg=' + encodeURIComponent('Producto creado'));
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al crear producto');
  }
}

// FORM EDITAR
export async function formEditar(req, res) {
  try {
    const id = Number(req.params.id);
    const rows = await query('SELECT * FROM Productos WHERE idProducto=?', [id]);
    const p = rows[0];
    if (!p) return res.redirect('/productos?msg=' + encodeURIComponent('Producto no encontrado'));

    const marcas = await query('SELECT idMarca, marca FROM Marcas ORDER BY marca');
    res.render('Productos/form', {
      titulo: `Editar producto #${p.idProducto}`,
      action: `/productos/${p.idProducto}?_method=PUT`,
      method: 'POST',
      marcas,
      data: p
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al cargar edición');
  }
}

// ACTUALIZAR
export async function actualizar(req, res) {
  try {
    const id = Number(req.params.id);
    const { producto, idMarca, Descripcion, precio_costo, precio_venta, existencia } = req.body;
    const sql = `
      UPDATE Productos
         SET producto=?, idMarca=?, Descripcion=?, precio_costo=?, precio_venta=?, existencia=?
       WHERE idProducto=?
    `;
    await query(sql, [producto, idMarca, Descripcion, precio_costo, precio_venta, existencia, id]);
    res.redirect('/productos?msg=' + encodeURIComponent('Producto actualizado'));
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al actualizar producto');
  }
}

// ELIMINAR
export async function eliminar(req, res) {
  try {
    const id = Number(req.params.id);
    await query('DELETE FROM Productos WHERE idProducto=?', [id]);
    res.redirect('/productos?msg=' + encodeURIComponent('Producto eliminado'));
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al eliminar producto');
  }
}
