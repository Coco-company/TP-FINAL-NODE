import express from 'express';
import cors from 'cors';
import productsRouter from './src/routes/products.routes.js';

const app = express();

app.use(cors()); //Permitir todos los origenes
app.use(express.json()); //Bodypareser 
app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
  res.send("Hola express");
});


//MUDADO A ROUTES
// app.get('/items', (req, res) => {
//   res.send("Ingresó a Items");
// });

// app.get('/items/:id', (req, res) => {

//   const query1 = req.query.query1;
//   const query2 = req.query.query2;

//   const itemId = req.params.id;
//   res.send(`Ingresó al Item ${itemId}`);
// });



// CAPTURAR ERRORES Ó RUTAS INVALIDAS
app.use((req,res,next) => res.status(404).send('Recurso no encontrado'));
app.use((req,res,next) => res.status(500).send('Error interno'));

const PORT = 3000;
// const PORT = process.port???? || 3000;  // <--- CAMBIAR (falta algo)
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));