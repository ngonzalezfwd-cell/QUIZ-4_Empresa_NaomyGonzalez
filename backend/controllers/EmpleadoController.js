const Empleado = require("../models/Empleado");
const ServiceEmpleado = require("../services/ServicesEmpleado");

exports.crearEmpleado = async (req, res) => {
    try {
        const { nombre, apellido, email, telefono, puesto } = req.body;
        const nuevoEmpleado = new Empleado(nombre, apellido, email, telefono, puesto);
        const respuesta = await ServiceEmpleado.postEmpleado(
            nuevoEmpleado.nombre, 
            nuevoEmpleado.apellido, 
            nuevoEmpleado.email, 
            nuevoEmpleado.telefono, 
            nuevoEmpleado.puesto
        );

        if (respuesta) {
            res.status(201).json({ 
                message: "Empleado creado exitosamente", 
                data: respuesta
            });
        } else {
            res.status(500).json({ message: "Falló la creación" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error interno", error: error.message });
    }
};

exports.obtenerEmpleados = async (req, res) => {
    try {
        const respuesta = await ServiceEmpleado.getEmpleado();
        res.status(200).json(respuesta);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener empleados", error: error.message });
    }
};
