const Departamento = require("../models/Departamento");
const ServiceDepartamento = require("../services/ServicesDepartamento");

exports.crearDepartamento = async (req, res) => {
    try {
        const { nombre, empleados } = req.body;
        const nuevoDepto = new Departamento(nombre, empleados);
        const respuesta = await ServiceDepartamento.postDepartamento(nuevoDepto.nombre, nuevoDepto.empleados);

        if (respuesta) {
            res.status(201).json({ message: "Departamento creado exitosamente", data: respuesta });
        } else {
            res.status(500).json({ message: "Falló la creación" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error interno", error: error.message });
    }
};

exports.obtenerDepartamentos = async (req, res) => {
    try {
        const respuesta = await ServiceDepartamento.getDepartamento();
        res.status(200).json(respuesta);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener departamentos", error: error.message });
    }
};

exports.actualizarDepartamento = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, empleados } = req.body;
        const respuesta = await ServiceDepartamento.updateDepartamento(nombre, empleados, id);

        if (respuesta) {
            res.status(200).json({ message: "Departamento actualizado exitosamente", data: respuesta });
        } else {
            res.status(500).json({ message: "Falló la actualización del departamento" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error interno", error: error.message });
    }
};

exports.asignarEmpleado = async (req, res) => {
    try {
        const { deptoId, empleado } = req.body;
        
        const todosDeptos = await ServiceDepartamento.getDepartamento();
        const deptoRaw = todosDeptos.find(d => d.id == deptoId);

        if (!deptoRaw) return res.status(404).json({ message: "Departamento no encontrado" });

        const deptoInstancia = new Departamento(deptoRaw.nombre, deptoRaw.empleados || []);
        deptoInstancia.empleados.push(empleado);

        const respuesta = await ServiceDepartamento.updateDepartamento(deptoInstancia.nombre, deptoInstancia.empleados, deptoId);
        
        if (respuesta) {
            res.status(200).json({ message: "Empleado asignado exitosamente", data: respuesta });
        } else {
            res.status(500).json({ message: "Falló la asignación" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error interno al asignar", error: error.message });
    }
};
