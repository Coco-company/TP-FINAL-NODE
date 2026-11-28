import express from 'express';
import cors from 'cors';
import productsRouter from './src/routes/products.routes.js';
//import categoriesRouter from './src/routes/categories.routes.js';
import authRouter from './src/routes/auth.routes.js';

const app = express();

app.use(cors()); // Permitir todos los origenes
app.use(express.json()); // Bodypareser middleware
app.use('/api/products', productsRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.send("Hola express");
});

// CAPTURAR ERRORES Ó RUTAS INVALIDAS
app.use((req,res,next) => res.status(404).send('Recurso no encontrado'));
app.use((req,res,next) => res.status(500).send('Error interno'));

const PORT = 3000;
// const PORT = process.port???? || 3000;  // <--- CAMBIAR (falta algo)
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));