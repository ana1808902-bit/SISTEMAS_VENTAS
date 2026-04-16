<?php
include("conexion.php");
$sql = "SELECT * FROM clientes";
$resultado = $conexion -> query($sql);

$clientes = [];

while ($fila = $resultado -> fetch_assoc()) {
    $clientes[] = $fila; 
}
echo json_encode($clientes);

$conexion -> close(); 
?>