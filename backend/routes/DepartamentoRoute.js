const express = require('express');
const router = express.Router();
const DepartamentoController = require("../controllers/DepartamentoController");

router.post("/crearDepartamento", DepartamentoController.crearDepartamento);
router.get("/obtenerDepartamentos", DepartamentoController.obtenerDepartamentos);
router.post("/asignarEmpleado", DepartamentoController.asignarEmpleado);
router.put("/:id", DepartamentoController.actualizarDepartamento);

module.exports = router;
