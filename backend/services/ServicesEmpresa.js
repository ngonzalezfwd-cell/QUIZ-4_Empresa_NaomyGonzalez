async function getEmpresa() {
    try {
        const response = await fetch('http://localhost:3000/Empresa');
        if (!response.ok) throw new Error('Error fetching Empresa');
        return await response.json();
    } catch (error) {
        console.error('Error fetching Empresa:', error);
        throw error;
    }
}

async function postEmpresa(nombre, departamentos) {
    try {
        const response = await fetch("http://localhost:3000/Empresa", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, departamentos })
        });
        if (!response.ok) throw new Error("Error en POST");
        return await response.json();
    } catch (error) {
        console.error('Error posting Empresa:', error);
        throw error;
    }
}

module.exports = {
    getEmpresa,
    postEmpresa
};
