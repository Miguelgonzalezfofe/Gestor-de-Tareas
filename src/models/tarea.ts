class Tarea {
    id: number;
    titulo: string;
    descripcion: string;
    completada: boolean;

    constructor(id: number, titulo: string, descripcion: string, completada: boolean = false) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.completada = completada;
    }
}

export default Tarea;