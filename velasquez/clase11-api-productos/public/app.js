const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const productos = await respuesta.json();
    lista.innerHTML = '';

    productos.forEach(producto => {
        const fila = document.createElement('li');
        fila.textContent =
            `${producto.nombre} | $${producto.precio} | ${producto.categoria} `;

        const boton = document.createElement('button');
        boton.type = 'button';
        boton.textContent = 'Eliminar';

        boton.addEventListener('click', async () => {
            const respuesta = await fetch(`/productos/${producto.id}`, {
                method: 'DELETE'
            });

            if (respuesta.ok) {
                await cargarProductos();
            } else {
                alert('No se pudo eliminar el producto');
            }
        });

        fila.appendChild(boton);
        lista.appendChild(fila);
    });
}

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const producto = {
        nombre: document.getElementById('nombre').value,
        precio: document.getElementById('precio').value,
        categoria: document.getElementById('categoria').value
    };

    const respuesta = await fetch('/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
    });

    if (!respuesta.ok) {
        const datos = await respuesta.json();
        alert(datos.error);
        return;
    }

    formulario.reset();
    await cargarProductos();
});

cargarProductos();