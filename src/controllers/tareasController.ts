class TareasController {
    private tareas: Array<{ id: number; titulo: string; descripcion: string; completada: boolean }> = [];
    private nextId: number = 1;

    public getTareas(req: any, res: any): void {
        res.json(this.tareas);
    }

    public addTarea(req: any, res: any): void {
        const { titulo, descripcion } = req.body;
        const nuevaTarea = { id: this.nextId++, titulo, descripcion, completada: false };
        this.tareas.push(nuevaTarea);
        res.status(201).json(nuevaTarea);
    }

    public updateTarea(req: any, res: any): void {
        const { id } = req.params;
        const { titulo, descripcion, completada } = req.body;
        const tarea = this.tareas.find(t => t.id === parseInt(id));

        if (tarea) {
            tarea.titulo = titulo !== undefined ? titulo : tarea.titulo;
            tarea.descripcion = descripcion !== undefined ? descripcion : tarea.descripcion;
            tarea.completada = completada !== undefined ? completada : tarea.completada;
            res.json(tarea);
        } else {
            res.status(404).send('Tarea no encontrada');
        }
    }

    public deleteTarea(req: any, res: any): void {
        const { id } = req.params;
        const index = this.tareas.findIndex(t => t.id === parseInt(id));

        if (index !== -1) {
            this.tareas.splice(index, 1);
            res.status(204).send();
        } else {
            res.status(404).send('Tarea no encontrada');
        }
    }
}

export default TareasController;