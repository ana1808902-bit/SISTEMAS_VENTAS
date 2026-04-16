<?php
include("conexion.php");
$id = $_GET['id'];

$sql = "SELECT * FROM clientes WHERE id = $id";
$resultado = $conexion-> query($sql);
$cliente = $resultado->fetch_assoc();
echo json_encode($cliente);

$conexion->close();
?>