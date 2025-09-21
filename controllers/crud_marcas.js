import { conectar } from '../models/db_conectar.js';
import { promisify } from 'util';

const query = promisify(conectar.query).bind(conectar);

// LISTAR
export async function listar(req, res) {
  const marcas = await query('SELECT * FROM Marcas ORDER BY idMarca DESC');
  res.render('Marcas/index', { marcas, msg: req.query.msg || '' });
}

// FORM NUEVO
export async function formNuevo(req, res) {
  res.render('Marcas/form', {
    titulo: 'Nueva marca',
    action: '/marcas',
    method: 'POST',
    data: { marca: '' }
  });
}

// CREAR
export async function crear(req, res) {
  const { marca } = req.body;
  await query('INSERT INTO Marcas (marca) VALUES (?)', [marca]);
  res.redirect('/marcas?msg=' + encodeURIComponent('Marca creada'));
}

// FORM EDITAR
export async function formEditar(req, res) {
  const id = req.params.id;
  const rows = await query('SELECT * FROM Marcas WHERE idMarca=?', [id]);
  const m = rows[0];
  if (!m) return res.redirect('/marcas?msg=' + encodeURIComponent('Marca no encontrada'));
  res.render('Marcas/form', {
    titulo: `Editar marca #${m.idMarca}`,
    action: `/marcas/${m.idMarca}?_method=PUT`,
    method: 'POST',
    data: m
  });
}

// ACTUALIZAR
export async function actualizar(req, res) {
  const id = req.params.id;
  const { marca } = req.body;
  await query('UPDATE Marcas SET marca=? WHERE idMarca=?', [marca, id]);
  res.redirect('/marcas?msg=' + encodeURIComponent('Marca actualizada'));
}

// ELIMINAR
export async function eliminar(req, res) {
  const id = req.params.id;
  await query('DELETE FROM Marcas WHERE idMarca=?', [id]);
  res.redirect('/marcas?msg=' + encodeURIComponent('Marca eliminada'));
}
