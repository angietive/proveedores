import express from 'express';
import cors from 'cors';
import provedor from './routes/proveedor.Routes.js'

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api',provedor)

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


