import React, { useState } from 'react';

function AsignarEmpleado({ departamentos, empleados, onSave, onCancel }) {
    const [depto, setDepto] = useState('');
    const [empleado, setEmpleado] = useState('');

    const handleSave = () => {
        if (!depto || !empleado) {
            alert("Seleccione ambos campos");
            return;
        }
        onSave(depto, empleado);
    };

    return (
        <div className="Formulario">
            <section className='Bloque'>
                <h2>Asignar Empleado a Depto.</h2>
                <label>Departamento</label>
                <select value={depto} onChange={(e) => setDepto(e.target.value)}>
                    <option value="">Seleccione...</option>
                    {departamentos.map((d, i) => (
                        <option key={i} value={d.nombre}>{d.nombre}</option>
                    ))}
                </select>
                <label>Empleado</label>
                <select value={empleado} onChange={(e) => setEmpleado(e.target.value)}>
                    <option value="">Seleccione...</option>
                    {empleados.map((e, i) => (
                        <option key={i} value={e.nombre}>{e.nombre}</option>
                    ))}
                </select>
                <div className="FormularioBotones">
                    <button className='Cancelar' onClick={onCancel}>Cancelar</button>
                    <button className='Guardar' onClick={handleSave}>Asignar</button>
                </div>
            </section>
        </div>
    );
}

export default AsignarEmpleado;
