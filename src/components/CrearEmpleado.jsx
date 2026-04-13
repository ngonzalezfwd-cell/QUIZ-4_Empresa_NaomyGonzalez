import React, { useState } from 'react';

function CrearEmpleado({ onSave, onCancel }) {
    const [emp, setEmp] = useState({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        puesto: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmp(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!emp.nombre || !emp.apellido || !emp.email || !emp.telefono || !emp.puesto) {
            alert("Por favor, completa todos los campos.");
            return;
        }
        onSave(emp);
    };

    return (
        <div className="Formulario">
            <section className='Bloque'>
                <h2>Crear Nuevo Empleado</h2>
                <input name="nombre" value={emp.nombre} onChange={handleChange} placeholder="Nombre" />
                <input name="apellido" value={emp.apellido} onChange={handleChange} placeholder="Apellido" />
                <input name="email" value={emp.email} onChange={handleChange} placeholder="Email" />
                <input name="telefono" value={emp.telefono} onChange={handleChange} placeholder="Teléfono" />
                <input name="puesto" value={emp.puesto} onChange={handleChange} placeholder="Puesto" />
                <div className="FormularioBotones">
                    <button className='Cancelar' onClick={onCancel}>Cancelar</button>
                    <button className='Guardar' onClick={handleSave}>Crear</button>
                </div>
            </section>
        </div>
    );
}

export default CrearEmpleado;
