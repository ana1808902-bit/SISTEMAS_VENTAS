let productos = JSON.parse(localStorage.getItem("productos")) || [];
document.getElementById("formProducto").addEventListener("submit", function (event) {
    event.preventDefault();

    let nombreProducto = document.getElementById("nombreProducto").value;
    let precio = document.getElementById("precio").value;
    let stock = document.getElementById("stock").value;

    productos.push({
        nombreProducto: nombreProducto,
        precio: precio,
        stock: stock
    });

    localStorage.setItem("productos", JSON.stringify(productos));

    mostrarProductos();
    /*limpiar formulario*/

    document.getElementById("nombreProducto").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";

});

function mostrarProductos() {

    let tabla = document.getElementById("tablaProductos");
    tabla.innerHTML = "";
    productos.forEach(function (producto, index) {
        let fila = "<tr>" +
            "<td>" + producto.nombreProducto + "</td>" +
            "<td>" + producto.precio + "</td>" +
            "<td>" + producto.stock + "</td>" +
            "<td><button onclick='eliminarProducto(" + index + ")'>Eliminar</button></td>" +
            "</tr>";

        tabla.innerHTML += fila;
    });
}

function eliminarProducto(index) {
    productos.splice(index, 1);
    localStorage.setItem("productos", JSON.stringify(productos));
    mostrarProductos();
}
mostrarProductos();

document.getElementById("buscarProducto").addEventListener("keyup", function(){
    let texto =this.value.toLowerCase();
    let productosFiltrados = productos.filter(function(producto){
        return producto.nombreProducto.toLowerCase().includes(texto);
    });
    mostrarProductosFiltrados(productosFiltrados)
});

function mostrarProductosFiltrados(lista){
    let tabla =document.getElementById("tablaProductos");
    tabla.innerHTML ="";
    lista.forEach(function(producto, index){

        let fila ="<tr>" + 
        "<td>" + producto.nombreProducto + "</td>" +
        "<td>" + producto.precio + "</td>" +
        "<td>" + producto.stock + "</td>" +
        "<td><button onclick='eliminarProducto(" + index + ")'>Eliminar</button></td>" +
        "</tr>";

        tabla.innerHTML += fila;
    });
}


















