import React from 'react';

function EmpresaDashboard({ empresa, departamentos, empleados }) {
    return (
        <div className="DepartamentosLista">
            <div className="EmpresaHeader">
                <h2>🏢 {empresa.nombre}</h2>
                <div className="EmpresaStats">
                    <div className="StatBox">
                        <h4>Departamentos</h4>
                        <p className="StatNum">{departamentos.length}</p>
                    </div>
                    <div className="StatBox">
                        <h4>Talentos Registrados</h4>
                        <p className="StatNum">{empleados.length}</p>
                    </div>
                </div>
            </div>

            <div className="DepartamentosContenedor">
                {departamentos.map((depto, i) => (
                    <div key={i} className="DepartamentoCard">
                        <h3>📁 {depto.nombre}</h3>
                        <p>{depto.descripcion || "Sin descripción"}</p>
                        <div className="EmpleadosGrid">
                            {(depto.empleados || []).map((emp, j) => (
                                <div key={j} className="EmpleadoItem">
                                    <span className="EmpNombre">{emp.nombre}</span>
                                    <span className="EmpPuesto">{emp.puesto}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EmpresaDashboard;
