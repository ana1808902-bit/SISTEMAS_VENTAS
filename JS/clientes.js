alert("JS funcionando");
document.getElementById("formCliente").addEventListener("submit", function (event) {
    event.preventDefault();

    let form = document.getElementById("formCliente");

    let id = document.getElementById("id_cliente").value;
    alert("ID que se envía: " + id);
    let url = id
        ?  "http://localhost:8080/sistemas_ventas/php/actualizar_cliente.php"
        : "http://localhost:8080/sistemas_ventas/php/guardar_cliente.php";

    fetch(url, {    

        method: "POST",
        body: new FormData(form)
    })
        .then(response => response.text())
        .then(data => {
            alert(data);
            form.reset();
            document.getElementById("id_cliente").value ="";
            cargarClientes();
        });
});

function cargarClientes() {
    fetch("http://localhost:8080/sistemas_ventas/php/listar_clientes.php")
        .then(response => response.json())
        .then(data => {
            console.log(data)
            let tabla = document.getElementById("tablaClientes");
            tabla.innerHTML = "";

            data.forEach(cliente => {

                let fila = document.createElement("tr");

                fila.innerHTML = `
                    <td>${cliente.nombre}</td>
                    <td>${cliente.telefono}</td>
                    <td>${cliente.correo}</td>
                    <td>
                        <button onclick="editarCliente(${cliente.id})">Editar</button>
                        
                        <button onclick="eliminarCliente(${cliente.id})">Eliminar</button> 

                    </td>
                `;

                tabla.appendChild(fila);

                fila.querySelector(".btnEditar").addEventListener("click", function(){
                    editarCliente(cliente.id);
                });

                fila.querySelector(".btnEliminar").addEventListener("click", function(){
                    eliminarCliente(cliente.id);
                });
            });
        });
}

cargarClientes();


function eliminarCliente(id) {
    alert("Eliminar ID:" + id);

    if (!confirm("¿Eliminar cliente?")) return;

    fetch("http://localhost:8080/sistemas_ventas/php/eliminar_cliente.php?id=" + id)

        .then(response => response.text())
        .then(data => {
            alert(data);
            cargarClientes();
        });
}


document.getElementById("buscarCliente").addEventListener("keyup", function () {
    let texto = this.value;

    fetch("http://localhost:8080/sistemas_ventas/php/buscar_clientes.php?buscar=" + texto)

        .then(response => response.json())
        .then(data => {
            let tabla = document.getElementById("tablaClientes");
            tabla.innerHTML = "";

            data.forEach(cliente => {
                let fila = `<tr> 
            <td>${cliente.nombre}</td>
            <td>${cliente.telefono}</td>
            <td>${cliente.correo}<td>
            <td>

                <button onclick="editarCliente(${cliente.id})">Editar</button>
                <button onclick="window.eliminarCliente(${cliente.id})">Eliminar</button>
            </td>

        </tr>`;

                tabla.innerHTML += fila;

            });
        });
});

function editarCliente(id){
    fetch("http://localhost:8080/sistemas_ventas/php/buscar_clientes.php?id=" + id)

    .then(res => res.text())
    .then(texto => {
        let data = JSON.parse(texto);
        document.getElementById("id_cliente").value = data.id;
        document.getElementById("nombre").value = data.nombre;
        document.getElementById("telefono").value = data.telefono;
        document.getElementById("correo").value = data.correo;
    })
}