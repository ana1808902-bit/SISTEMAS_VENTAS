let clientes = JSON.parse (localStorage.getItem("clientes")) || [];
let productos = JSON.parse(localStorage.getItem("productos")) || [];
let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

document.getElementById("totalClientes").textContent = clientes.length;
document.getElementById("totalProductos").textContent = productos.length;
document.getElementById("totalVentas").textContent = ventas.
length;

let totalVendido = 0;

ventas.forEach(function(venta){
    totalVendido += Number(venta.total);
});
document.getElementById("totalVendido").textContent = "$" + totalVendido;