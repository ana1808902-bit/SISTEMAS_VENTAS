<?php
include("conexion.php");

$nombre = $_POST ['nombre'];
$correo = $_POST ['correo'];
$telefono = $_POST ['telefono'];

$sql = "INSERT INTO clientes (nombre, correo, telefono)
VALUES ('$nombre', '$correo', '$telefono')";

if($conexion -> query($sql)=== TRUE){
    echo "Cliente guardado correctamente";
} else {
    echo "Error: " . $conexion -> error;
}

$conexion -> close(); 
?>