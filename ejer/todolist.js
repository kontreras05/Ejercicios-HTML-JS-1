document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.add-form');
  const input = document.querySelector('#nueva-tarea');
  const list = document.querySelector('.todo-list');

  // Añadir tarea
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = input.value.trim();
    if (!texto) return;

    // Crear elementos de la tarea
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = texto;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';

    const btnCompletar = document.createElement('button');
    btnCompletar.textContent = 'Completar';

    li.appendChild(span);
    li.appendChild(btnEliminar);
    li.appendChild(btnCompletar);

    // Agregar a la lista
    list.appendChild(li);
    
    input.value = '';
    input.focus();
  });

  // Delegación de eventos para botones
  list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    // Eliminar
    if (e.target.textContent === 'Eliminar') {
      li.remove();
    }

    // Completar
    if (e.target.textContent === 'Completar') {
      li.style.textDecoration = 
        li.style.textDecoration === 'line-through' ? 'none' : 'line-through';
    }
  });
});
