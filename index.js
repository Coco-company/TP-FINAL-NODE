import express from 'express';
import cors from 'cors';
import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';
import routeCheck from './src/middlewares/route.middleware.js';

const app = express();

app.use(cors()); // Permitir todos los origenes
app.use(express.json()); // Bodypareser middleware

app.use('/api/products', productsRouter);
app.use('/api/auth', authRouter);
app.use('/', (req,res)=>{res.json("API operativa")});

// CAPTURAR ERRORES Ó RUTAS INVALIDAS
app.use(routeCheck);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));