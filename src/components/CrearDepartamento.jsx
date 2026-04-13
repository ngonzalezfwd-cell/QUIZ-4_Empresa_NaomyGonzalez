import React, { useState } from 'react';

function CrearDepartamento({ onSave, onCancel }) {
    const [nombre, setNombre] = useState('');

    const handleSave = () => {
        if (nombre.trim() === "") {
            alert("El nombre no puede estar vacío");
            return;
        }
        onSave(nombre);
        setNombre('');
    };

    return (
        <div className="Formulario">
            <section className='Bloque'>
                <h2>Crear Nuevo Departamento</h2>
                <label>Nombre del Departamento</label>
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Recursos Humanos"
                />
                <div className="FormularioBotones">
                    <button className='Cancelar' onClick={onCancel}>Cancelar</button>
                    <button className='Guardar' onClick={handleSave}>Guardar</button>
                </div>
            </section>
        </div>
    );
}

export default CrearDepartamento;
