import express from "express";
import {
  traerTodos,
  traerPorApellidos,
  crear,
  editar,
  eliminar,
  traerTodosOrdenados,
} from "../controllers/proveedoresController.js";

const router = express.Router();

router.get("/proveedor", traerTodos);
router.get("/proveedor/:apellido", traerPorApellidos);
router.post("/proveedor", crear);
router.put("/proveedor/:id", editar);
router.delete("/proveedor/:id", eliminar);
router.get("/proveedores",traerTodosOrdenados)

export default router;
