import React, { useState, useEffect } from 'react';
import CrearDepartamento from '../components/CrearDepartamento';
import CrearEmpleado from '../components/CrearEmpleado';
import AsignarEmpleado from '../components/AsignarEmpleado';
import EmpresaDashboard from '../components/EmpresaDashboard';

const BASE_URL = 'http://localhost:3001';

function Home() {
    const [empresa, setEmpresa] = useState({ nombre: "ByteCraft", departamentos: [], empleados: [] });
    const [departamentos, setDepartamentos] = useState([]);
    const [empleadosDisponibles, setEmpleadosDisponibles] = useState([]);
    const [view, setView] = useState(null);

    const cargarDatos = async () => {
        try {
            const resEmp = await fetch(`${BASE_URL}/empresa`);
            const dataEmp = await resEmp.json();
            setEmpresa(dataEmp.data || empresa);

            const resDep = await fetch(`${BASE_URL}/departamento/obtenerDepartamentos`);
            const dataDep = await resDep.json();
            setDepartamentos(dataDep);

            const resEmply = await fetch(`${BASE_URL}/empleado/obtenerEmpleados`);
            const dataEmply = await resEmply.json();
            setEmpleadosDisponibles(dataEmply);
        } catch (error) {
            console.error("Error cargando datos:", error);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const handleGuardarDepto = async (nombre) => {
        try {
            const res = await fetch(`${BASE_URL}/departamento/crearDepartamento`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, empleados: [] })
            });
            if (res.ok) {
                alert(`Departamento ${nombre} creado.`);
                setView(null);
                cargarDatos();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleCrearEmpleado = async (empleado) => {
        try {
            const res = await fetch(`${BASE_URL}/empleado/crearEmpleado`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(empleado)
            });
            if (res.ok) {
                alert(`Empleado ${empleado.nombre} creado.`);
                setView(null);
                cargarDatos();
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleAsignarEmp = async (deptoNombre, empNombre) => {
        const depto = departamentos.find(d => d.nombre === deptoNombre);
        const emp = empleadosDisponibles.find(e => e.nombre === empNombre);

        if (depto && emp) {
            try {
                const res = await fetch(`${BASE_URL}/departamento/asignarEmpleado`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ deptoId: depto.id, empleado: emp })
                });
                if (res.ok) {
                    alert(`Asignado con éxito.`);
                    setView(null);
                    cargarDatos();
                }
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <div>
            <div className="Menu">
                <div>
                    <button onClick={() => setView('depto')}>1. Crear Departamento</button>
                    <button onClick={() => setView('empleado')}>2. Crear Nuevo Empleado</button>
                    <button onClick={() => setView('asignar')}>3. Asignar Empleado</button>
                </div>
                <div>
                    <button onClick={() => setView(view === 'dashboard' ? null : 'dashboard')}>4. Mostrar Empresa</button>
                    <button onClick={() => alert("Saliendo...")}>5. Salir</button>
                </div>
            </div>

            {view === 'depto' && <CrearDepartamento onSave={handleGuardarDepto} onCancel={() => setView(null)} />}
            {view === 'empleado' && <CrearEmpleado onSave={handleCrearEmpleado} onCancel={() => setView(null)} />}
            {view === 'asignar' && <AsignarEmpleado departamentos={departamentos} empleados={empleadosDisponibles} onSave={handleAsignarEmp} onCancel={() => setView(null)} />}
            {view === 'dashboard' && <EmpresaDashboard empresa={empresa} departamentos={departamentos} empleados={empleadosDisponibles} />}
        </div>
    );
}

export default Home;