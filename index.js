import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import methodOverride from 'method-override';
import expressLayouts from 'express-ejs-layouts';

// Productos
import {
  listar as listarProductos, formNuevo as formNuevoProd, crear as crearProd,
  formEditar as formEditarProd, actualizar as actualizarProd, eliminar as eliminarProd
} from './controllers/crud_productos.js';

// Marcas
import {
  listar as listarMarcas, formNuevo as formNuevoMarca, crear as crearMarca,
  formEditar as formEditarMarca, actualizar as actualizarMarca, eliminar as eliminarMarca
} from './controllers/crud_marcas.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// middlewares
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

// rutas
app.get('/', (req, res) => res.redirect('/productos'));

// productos
app.get('/productos', listarProductos);
app.get('/productos/nuevo', formNuevoProd);
app.post('/productos', crearProd);
app.get('/productos/:id/editar', formEditarProd);
app.put('/productos/:id', actualizarProd);
app.delete('/productos/:id', eliminarProd);

// marcas
app.get('/marcas', listarMarcas);
app.get('/marcas/nuevo', formNuevoMarca);
app.post('/marcas', crearMarca);
app.get('/marcas/:id/editar', formEditarMarca);
app.put('/marcas/:id', actualizarMarca);
app.delete('/marcas/:id', eliminarMarca);

// run
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`➡  http://localhost:${PORT}`));
