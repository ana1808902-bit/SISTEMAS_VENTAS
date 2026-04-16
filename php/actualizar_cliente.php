<?php
include("conexion.php");

$id = $_POST['id'];
$nombre = $_POST['nombre'];
$telefono = $_POST['telefono'];
$correo = $_POST['correo'];

$sql = "UPDATE clientes 
        SET nombre='$nombre', telefono='$telefono', correo='$correo' 
        WHERE id=$id";

if ($conexion->query($sql) === TRUE) {
    echo "Cliente actualizado correctamente";
} else {
    echo "Error al actualizar";
}

$conexion->close();
?>