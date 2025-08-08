import conexion from "../db.js";

export async function traerTodo() {
  const [rows] = await conexion.query("SELECT * FROM proveedor");
  return rows;
}

export async function traerPorApellido(apellido) {
  const [rows] = await conexion.query(
    "SELECT * FROM proveedor WHERE primer_apellido = ? OR segundo_apellido = ?",
    [apellido, apellido]
  );
  return rows;
}

export async function crearProveedor(proveedor) {
  try {
    const { nombre, primer_apellido, segundo_apellido, direccion, telefono } =
      proveedor;
    const [result] = await conexion.query(
      `INSERT INTO proveedor (nombre, primer_apellido, segundo_apellido, direccion, telefono)
       VALUES (?, ?, ?, ?, ?)`,
      [nombre, primer_apellido, segundo_apellido, direccion, telefono]
    );
    return result;
  } catch (error) {
    console.error("Error al crear proveedor:", error);
    throw error;
  }
}

export async function editarProveedor(id, proveedor) {
  try {
    const { nombre, primer_apellido, segundo_apellido, direccion, telefono } =
      proveedor;
    const [result] = await conexion.query(
      `UPDATE proveedor SET nombre = ?, primer_apellido = ?, segundo_apellido = ?, direccion = ?, telefono = ? WHERE id = ?`,
      [nombre, primer_apellido, segundo_apellido, direccion, telefono, id]
    );
    return result;
  } catch (error) {
    console.error("Error al editar proveedor:", error);
    throw error;
  }
}

export async function eliminarProveedor(id) {
  try {
    const [result] = await conexion.query(
      "DELETE FROM proveedor WHERE id = ?",
      [id]
    );
    return result;
  } catch (error) {
    console.error("Error al eliminar proveedor:", error);
    throw error;
  }
}


export async function traerTodoOrdenadoPorApellido() {
  try {
    const [rows] = await conexion.query(
      "SELECT * FROM proveedor ORDER BY primer_apellido DESC"
    );
    return rows;
  } catch (error) {
    console.error("Error al obtener proveedores ordenados:", error);
    throw error;
  }
}