const express = require('express');
const cors = require('cors');
require('./config/db'); 

const departamentoRoutes = require('./routes/departamentoRoutes');
const empleadoRoutes = require('./routes/empleadoRoutes');

const app = express();


app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads')); 


app.use('/api/departamentos', departamentoRoutes); 
app.use('/api/empleados', empleadoRoutes);

app.get('/', (req, res) => {
    res.json({ message: "¡Bienvenido al backend del Sistema de Empleados" });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}.`);
});