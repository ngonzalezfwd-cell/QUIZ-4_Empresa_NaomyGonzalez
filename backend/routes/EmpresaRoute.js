const express = require('express');
const router = express.Router();
const EmpresaController = require("../controllers/EmpresaController");

router.get("/", EmpresaController.obtenerEmpresa);
router.post("/crearEmpresa", EmpresaController.crearEmpresa);

module.exports = router;
