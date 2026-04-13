async function getEmpleado() {
    try {
        const response = await fetch('http://localhost:3000/Empleado');
        if (!response.ok) throw new Error('Error fetching Empleado');
        return await response.json();
    } catch (error) {
        console.error('Error fetching Empleado:', error);
        throw error;
    }
}

async function postEmpleado(nombre, apellido, email, telefono, puesto) {
    try {
        const response = await fetch("http://localhost:3000/Empleado", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, apellido, email, telefono, puesto })
        });
        if (!response.ok) throw new Error("Error en POST");
        return await response.json();
    } catch (error) {
        console.error('Error posting Empleado:', error);
        throw error;
    }
}

module.exports = {
    getEmpleado,
    postEmpleado
};
