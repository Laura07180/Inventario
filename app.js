document.addEventListener("DOMContentLoaded", mostrarProductos);

function obtenerProductos() {
    return JSON.parse(localStorage.getItem("productos")) || [];
}

function guardarProductos(productos) {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function agregarProducto() {
    let nombre = document.getElementById("nombre").value;
    let categoria = document.getElementById("categoria").value;
    let precio = parseFloat(document.getElementById("precio").value);
    let stock = parseInt(document.getElementById("stock").value);

    if (!nombre || !categoria || isNaN(precio) || isNaN(stock)) {
        alert("Complete todos los campos");
        return;
    }

    let productos = obtenerProductos();

    let nuevoProducto = {
        id: Date.now(),
        nombre,
        categoria,
        precio,
        stock
    };

    productos.push(nuevoProducto);
    guardarProductos(productos);
    mostrarProductos();

    document.getElementById("nombre").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";
}

function mostrarProductos() {
    let productos = obtenerProductos();
    let tabla = document.getElementById("tablaProductos");

    tabla.innerHTML = "";

    productos.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.nombre}</td>
                <td>${p.categoria}</td>
                <td>${p.precio}</td>
                <td>${p.stock}</td>
                <td>
                    <button onclick="eliminarProducto(${p.id})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function eliminarProducto(id) {
    let productos = obtenerProductos();
    productos = productos.filter(p => p.id !== id);
    guardarProductos(productos);
    mostrarProductos();
}
