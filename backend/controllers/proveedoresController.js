
import {
  crearProveedor,
  editarProveedor,
  traerTodo,
  traerPorApellido,
  traerTodoOrdenadoPorApellido,
  eliminarProveedor
} from "../models/proveedoresModel.js";

export async function traerTodos(req, res) {
  try {
    const proveedor = await traerTodo();
    res.status(200).send({
      estado: "ok",
      data: proveedor,
    });
  } catch (error) {
    console.error("Error al obtener proveedores:", error);
    res.status(500).json({ error: "Error al obtener proveedores" });
  }
}

export async function traerPorApellidos(req, res) {
  try {
    const apellido = req.params.apellido;
    const proveedor = await traerPorApellido(apellido);

    if (proveedor.length === 0) {
      return res.status(200).send({
        estado: "ok",
        data: "Proveedor no existe"
      });
    }

    res.status(200).send({
      estado: "ok",
      data: proveedor,
    });

  } catch (error) {
    console.error("Error al obtener proveedores por apellido:", error);
    res.status(500).json({ error: "Error al obtener proveedores" });
  }
}

export async function crear(req, res) {
  try {
    const nuevoProveedor = req.body;
    const result = await crearProveedor(nuevoProveedor);
    res.status(201).send({
      estado: "ok",
      mensaje: "Proveedor creado",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error al crear proveedor:", error);
    res.status(500).json({ error: "Error al crear proveedor" });
  }
}

export async function editar(req, res) {
  try {
    const id = req.params.id;
    const datosProveedor = req.body;
    const result = await editarProveedor(id, datosProveedor);
    if (result.affectedRows === 0) {
      return res.status(404).send({
        estado: "error",
        mensaje: "Proveedor no encontrado",
      });
    }
    res.status(200).send({
      estado: "ok",
      mensaje: "Proveedor actualizado",
    });
  } catch (error) {
    console.error("Error al editar proveedor:", error);
    res.status(500).json({ error: "Error al editar proveedor" });
  }
}


export async function eliminar(req, res) {
  try {
    const id = req.params.id;
    const result = await eliminarProveedor(id);
    
    if (result.affectedRows === 0) {
      return res.status(404).send({
        estado: "error",
        mensaje: "Proveedor no encontrado",
      });
    }
    
    res.status(200).send({
      estado: "ok",
      mensaje: "Proveedor eliminado",
    });
  } catch (error) {
    console.error("Error al eliminar proveedor:", error);
    res.status(500).json({ error: "Error al eliminar proveedor" });
  }
}


export async function traerTodosOrdenados(req, res) {
  try {
    const proveedor = await traerTodoOrdenadoPorApellido();
    res.status(200).send({
      estado: "ok",
      data: proveedor,
    });
  } catch (error) {
    console.error("Error al obtener proveedores ordenados:", error);
    res.status(500).json({ error: "Error al obtener proveedores ordenados" });
  }
}