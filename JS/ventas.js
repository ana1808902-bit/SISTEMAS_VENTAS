let ventas = JSON.parse(localStorage.getItem("ventas")) || [];
let productos = JSON.parse(localStorage.getItem("productos")) || [];
let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

/*cargar productos en el select*/

function cargarProductos() {
    let select = document.getElementById("producto");

    select.innerHTML = "";

    productos.forEach(function (prod) {

        let opcion = document.createElement("option");

        opcion.value = prod.nombreProducto;
        opcion.text = prod.nombreProducto;

        select.appendChild(opcion);

    });

}

/*cargar clientes en select*/

function cargarClientes() {
    let select = document.getElementById("cliente");

    select.innerHTML = "";

    clientes.forEach(function (cli) {

        let opcion = document.createElement("option");

        opcion.value = cli.nombre;
        opcion.text = cli.nombre;

        select.appendChild(opcion);

    });

}

/*precio automatico*/

document.getElementById("producto").addEventListener("change", function () {

    let nombreProducto = this.value;

    let productoEncontrado = productos.find(function (p) {
        return p.nombreProducto === nombreProducto;
    });

    if (productoEncontrado) {
        document.getElementById("precio").value = productoEncontrado.precio;
    }
});

/*total automatico*/

document.getElementById("cantidad").addEventListener("input", function () {

    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    let total = Number(cantidad) * Number(precio);

    document.getElementById("total").value = total;
});

/*Registrar venta*/

document.getElementById("formVenta").addEventListener("submit", function (event) {

    event.preventDefault();

    let cliente = document.getElementById("cliente").value;
    let producto = document.getElementById("producto").value;
    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    let total = Number(cantidad) * Number(precio);

    /*buscar producto*/

    let productoEncontrado = productos.find(function (p) {
        return p.nombreProducto === producto;
    });

    /*descontar stock*/

    if (productoEncontrado) {
        productoEncontrado.stock = Number(productoEncontrado.stock) - Number(cantidad);
        localStorage.setItem("productos", JSON.stringify(productos));
    }

    /*guardar ventas*/

    ventas.push({
        cliente: cliente,
        producto: producto,
        cantidad: cantidad,
        total: total
    });

    localStorage.setItem("ventas", JSON.stringify(ventas));

    mostrarVentas();




    /*limpiar formulario*/

    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";

});

/*mostrar ventas*/

function mostrarVentas() {

    let tabla = document.getElementById("tablaVentas");
    tabla.innerHTML = "";

    ventas.forEach(function (venta, index) {

        let fila = "<tr>" +
            "<td>" + venta.cliente + "</td>" +
            "<td>" + venta.producto + "</td>" +
            "<td>" + venta.cantidad + "</td>" +
            "<td>" + venta.total + "</td>" +
            "<td><button onclick='eliminarVenta(" + index + ")'>Eliminar</button></td>" +

            "</tr>";

        tabla.innerHTML += fila;

    });

}

function eliminarVenta(index) {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    let venta = ventas[index];
    let productoEncontrado = productos.find(function (p) {
        return p.nombreProducto === venta.producto;
    });
    if (productoEncontrado) {
        productoEncontrado.stock = parseInt(productoEncontrado.stock) + parseInt(venta.cantidad);
    }
    localStorage.setItem("productos", JSON.stringify(productos));
    ventas.splice(index, 1);
    localStorage.setItem("ventas", JSON.stringify(ventas));

    mostrarVentas();
}

/*ejecutar funciones al abrir la pagina*/

mostrarVentas();
cargarProductos();
cargarClientes();