import express from 'express';
import path from 'path';
import { setTareasRoutes } from './routes/tareasRoutes';

const app = express();
const PORT = process.env.PORT || 5500;


app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));


setTareasRoutes(app);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});