async function getDepartamento() {
    try {
        const response = await fetch('http://localhost:3000/Departamento');
        if (!response.ok) throw new Error('Error fetching Departamento');
        return await response.json();
    } catch (error) {
        console.error('Error fetching Departamento:', error);
        throw error;
    }
}

async function postDepartamento(nombre, empleados) {
    try {
        const response = await fetch("http://localhost:3000/Departamento", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, empleados })
        });
        if (!response.ok) throw new Error("Error en POST");
        return await response.json();
    } catch (error) {
        console.error('Error posting Departamento:', error);
        throw error;
    }
}

async function updateDepartamento(nombre, empleados, id) {
    try {
        const response = await fetch(`http://localhost:3000/Departamento/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, empleados })
        });
        if (!response.ok) throw new Error("Error en PUT");
        return await response.json();
    } catch (error) {
        console.error('Error updating Departamento:', error);
        throw error;
    }
}

module.exports = {
    getDepartamento,
    postDepartamento,
    updateDepartamento
};
