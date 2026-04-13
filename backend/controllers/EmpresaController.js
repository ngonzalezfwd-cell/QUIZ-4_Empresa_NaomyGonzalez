const Empresa = require("../models/Empresa");
const ServiceEmpresa = require("../services/ServicesEmpresa");

exports.obtenerEmpresa = async (req, res) => {
    try {
        let raw = await ServiceEmpresa.getEmpresa();
        if (Array.isArray(raw)) raw = raw[0] || { nombre: "ByteCraft", departamentos: [] };

        const empresaInstancia = new Empresa(raw.nombre, raw.departamentos);
        res.status(200).json({ data: empresaInstancia });
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor", error: error.message });
    }
};

exports.crearEmpresa = async (req, res) => {
    try {
        const { nombre, departamentos } = req.body;
        const nuevaEmpresa = new Empresa(nombre, departamentos);
        const respuesta = await ServiceEmpresa.postEmpresa(nuevaEmpresa.nombre, nuevaEmpresa.departamentos);

        if (respuesta) {
            res.status(201).json({ message: "Empresa creada exitosamente", data: respuesta });
        } else {
            res.status(500).json({ message: "Falló la inserción" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor", error: error.message });
    }
};
