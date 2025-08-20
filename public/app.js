
        // Clase para gestionar las tareas y la interacción con la API y localStorage
        class GestorTareas {
            constructor(apiUrl) {
                this.apiUrl = apiUrl;
                this.lista = document.getElementById('lista-tareas');
            }

            // Guarda las tareas en localStorage
            guardarEnLocalStorage(tareas) {
                localStorage.setItem('tareas', JSON.stringify(tareas));
            }

            // Obtiene las tareas desde localStorage
            obtenerDeLocalStorage() {
                const tareas = localStorage.getItem('tareas');
                return tareas ? JSON.parse(tareas) : [];
            }

            // Carga las tareas desde la API, si falla usa localStorage
            async cargarTareas() {
                let tareas = [];
                try {
                    const res = await fetch(this.apiUrl);
                    tareas = await res.json();
                    this.guardarEnLocalStorage(tareas);
                } catch (e) {
                    tareas = this.obtenerDeLocalStorage();
                }
                this.mostrarTareas(tareas);
            }

            // Muestra las tareas en la lista
            mostrarTareas(tareas) {
                this.lista.innerHTML = '';
                tareas.forEach(tarea => {
                    const li = document.createElement('li');
                    li.className = `list-group-item tarea-item ${tarea.completada ? 'completada' : ''}`;
                    li.innerHTML = `
                        <div class="row w-100">
                            <div class="col-12 col-md-9">
                                <strong class="fs-5">${tarea.titulo}</strong>
                                <div class="text-muted">${tarea.descripcion}</div>
                                <span class="badge bg-${tarea.completada ? 'success' : 'secondary'} mt-2">${tarea.completada ? 'Completada' : 'Pendiente'}</span>
                            </div>
                            <div class="col-12 col-md-3 d-flex justify-content-md-end align-items-center mt-2 mt-md-0">
                                <button onclick="gestor.completarTarea(${tarea.id}, ${!tarea.completada})" class="btn btn-sm btn-outline-success me-1" title="Completar/Desmarcar">
                                    <i class="bi ${tarea.completada ? 'bi-x-circle' : 'bi-check-circle'}"></i>
                                </button>
                                <button onclick="gestor.editarTarea(${tarea.id}, '${tarea.titulo.replace(/'/g, '\'')}', '${tarea.descripcion.replace(/'/g, '\'')}')" class="btn btn-sm btn-outline-warning me-1" title="Editar">
                                    <i class="bi bi-pencil-square"></i>
                                </button>
                                <button onclick="gestor.eliminarTarea(${tarea.id})" class="btn btn-sm btn-outline-danger" title="Eliminar">
                                    <i class="bi bi-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    this.lista.appendChild(li);
                });
            }

            // Agrega una nueva tarea usando la API
            async agregarTarea(titulo, descripcion) {
                await fetch(this.apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ titulo, descripcion })
                });
                this.cargarTareas();
            }

            // Marca una tarea como completada o pendiente
            async completarTarea(id, completada) {
                await fetch(`${this.apiUrl}/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ completada })
                });
                this.cargarTareas();
            }

            // Elimina una tarea
            async eliminarTarea(id) {
                await fetch(`${this.apiUrl}/${id}`, {
                    method: 'DELETE'
                });
                this.cargarTareas();
            }

            // Edita el título y descripción de una tarea
            editarTarea(id, titulo, descripcion) {
                const nuevoTitulo = prompt('Nuevo título:', titulo);
                const nuevaDescripcion = prompt('Nueva descripción:', descripcion);
                if (nuevoTitulo !== null && nuevaDescripcion !== null) {
                    fetch(`${this.apiUrl}/${id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ titulo: nuevoTitulo, descripcion: nuevaDescripcion })
                    }).then(() => this.cargarTareas());
                }
            }
        }

        // Instancia global para usar en los botones
        const gestor = new GestorTareas('/api/tareas');

        // Evento para agregar tarea desde el formulario
        document.getElementById('form-tarea').addEventListener('submit', function(e) {
            e.preventDefault();
            const titulo = document.getElementById('titulo').value;
            const descripcion = document.getElementById('descripcion').value;
            gestor.agregarTarea(titulo, descripcion);
            document.getElementById('form-tarea').reset();
        });

        // Cargar tareas al iniciar la página
        gestor.cargarTareas();