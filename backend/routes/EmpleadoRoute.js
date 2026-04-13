const express = require('express');
const router = express.Router();
const EmpleadoController = require("../controllers/EmpleadoController");

router.post("/crearEmpleado", EmpleadoController.crearEmpleado);
router.get("/obtenerEmpleados", EmpleadoController.obtenerEmpleados);

module.exports = router;
