const express = require('express');
const app = express();
const PORT = 3000;
// Permite recibir datos en formato JSON
app.use(express.json());
// Publica los archivos de la carpeta public
app.use(express.static('public'));
// "Base de datos" temporal
let productos = [
    { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computación' },
    { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
    { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];

let siguienteId = 4;
// Aquí se agregarán las rutas (Partes 2 a 4)

// Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos);
});
// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
});

// Crear un producto nuevo
function precioValido(precio) {
    if (typeof precio !== 'number' && typeof precio !== 'string') {
        return false;
    }

    if (typeof precio === 'string' && precio.trim() === '') {
        return false;
    }

    const numero = Number(precio);
    return Number.isFinite(numero) && numero >= 0;
}

app.post('/productos', (req, res) => {
    const { nombre, precio, categoria } = req.body || {};

    if (typeof nombre !== 'string' || nombre.trim() === '') {
        return res.status(400).json({ error: 'Ingrese el nombre del producto' });
    }

    if (!precioValido(precio)) {
        return res.status(400).json({ error: 'Ingrese un precio numérico mayor o igual a cero' });
    }

    const nuevo = {
        id: siguienteId++,
        nombre: nombre.trim(),
        precio: Number(precio),
        categoria: typeof categoria === 'string' && categoria.trim()
            ? categoria.trim()
            : 'General'
    };

    productos.push(nuevo);
    res.status(201).json(nuevo);
});

// Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const { nombre, precio, categoria } = req.body || {};

    if (precio !== undefined && !precioValido(precio)) {
        return res.status(400).json({ error: 'Ingrese un precio numérico mayor o igual a cero' });
    }

    if (nombre !== undefined && (typeof nombre !== 'string' || !nombre.trim())) {
        return res.status(400).json({ error: 'Ingrese un nombre válido' });
    }

    if (categoria !== undefined && (typeof categoria !== 'string' || !categoria.trim())) {
        return res.status(400).json({ error: 'Ingrese una categoría válida' });
    }

    if (nombre !== undefined) producto.nombre = nombre.trim();
    if (precio !== undefined) producto.precio = Number(precio);
    if (categoria !== undefined) producto.categoria = categoria.trim();

    res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);
    if (!existe) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    productos = productos.filter(p => p.id !== id);
    res.json({ mensaje: 'Producto eliminado' });
});

app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;

    if (typeof nombre !== 'string' || !nombre.trim()) {
        return res.status(400).json({ error: 'Escriba un nombre para buscar' });
    }

    const texto = nombre.trim().toLowerCase();
    const encontrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto)
    );

    res.json(encontrados);
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});