document.addEventListener('DOMContentLoaded', () => {
  const btnDescargar = document.getElementById('descargar');
  const estado = document.getElementById('estado');
  const list = document.querySelector('.todo-list');

  btnDescargar.addEventListener('click', async () => {
    estado.textContent = 'Descargando...';

    try {
      // Pedimos la lista completa
      const res = await fetch('https://jsonplaceholder.typicode.com/todos');
      if (!res.ok) throw new Error('Error al descargar: ' + res.status);
      const todos = await res.json();

      // Crear archivo JSON para descargar
      const blob = new Blob([JSON.stringify(todos, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'todos.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      // Mostrar solo los primeros 10 elementos
      list.innerHTML = '';
      const primerosDiez = todos.slice(0, 10);
      primerosDiez.forEach(item => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = item.title;

        if (item.completed) {
          span.style.textDecoration = 'line-through';
        }

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';

        const btnCompletar = document.createElement('button');
        btnCompletar.textContent = 'Completar';

        li.appendChild(span);
        li.appendChild(btnEliminar);
        li.appendChild(btnCompletar);
        list.appendChild(li);
      });

      estado.textContent = 'Descarga completa y primeros 10 elementos mostrados.';
    } catch (err) {
      console.error(err);
      estado.textContent = 'Error: No se pudo descargar la lista.';
    }
  });

  // Delegación de eventos para manejar Eliminar / Completar
  list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    if (e.target.textContent === 'Eliminar') {
      li.remove();
    }

    if (e.target.textContent === 'Completar') {
      const span = li.querySelector('span');
      span.style.textDecoration =
        span.style.textDecoration === 'line-through' ? 'none' : 'line-through';
    }
  });
});
