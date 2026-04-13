const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const EmpresaRoute = require("./backend/routes/EmpresaRoute");
const DepartamentoRoute = require("./backend/routes/DepartamentoRoute");
const EmpleadoRoute = require("./backend/routes/EmpleadoRoute");

app.use("/empresa", EmpresaRoute);
app.use("/departamento", DepartamentoRoute);
app.use("/empleado", EmpleadoRoute);

const PORT = 3001; 

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto http://localhost:${PORT}`);
});
