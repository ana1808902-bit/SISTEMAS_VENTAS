<?php
include ("conexion.php");
$id = $_GET['id'];
$sql = "DELETE FROM clientes WHERE id = $id";

if ($conexion-> query($sql)) {
    echo "cliente eliminado"; 
} else {
    echo "Error al cliente";
}

$conexion -> close();

?>