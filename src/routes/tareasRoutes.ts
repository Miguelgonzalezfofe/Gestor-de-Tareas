import { Router } from 'express';
import TareasController from '../controllers/tareasController';
import type { Application } from 'express';

const router = Router();
const tareasController = new TareasController();

export function setTareasRoutes(app: Application) {
    app.use('/api/tareas', router);

    router.get('/', tareasController.getTareas.bind(tareasController));
    router.post('/', tareasController.addTarea.bind(tareasController));
    router.put('/:id', tareasController.updateTarea.bind(tareasController));
    router.delete('/:id', tareasController.deleteTarea.bind(tareasController));
}