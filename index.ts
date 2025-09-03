
interface Todo {
	title: string;
	completed: boolean;
	dueDate?: Date;
}



function loadTodos(): Todo[] {
	const data = localStorage.getItem('todos');
	if (!data) return [];
	try {
		const arr = JSON.parse(data);
		return arr.map((t: any) => ({
			...t,
			dueDate: t.dueDate ? new Date(t.dueDate) : undefined
		}));
	} catch {
		return [];
	}
}

function saveTodos() {
	localStorage.setItem('todos', JSON.stringify(todos));
}

let todos: Todo[] = loadTodos();


const todoForm = document.getElementById('todo-form') as HTMLFormElement;
const todoTitle = document.getElementById('todo-title') as HTMLInputElement;
const todoDueDate = document.getElementById('todo-dueDate') as HTMLInputElement;
const todoList = document.getElementById('todo-list') as HTMLUListElement;
const todoEmpty = document.getElementById('todo-empty') as HTMLDivElement;

function renderTodos() {
	todoList.innerHTML = '';
	todos.forEach((todo, idx) => {
		const li = document.createElement('li');
		li.className = 'list-group-item d-flex align-items-center justify-content-between';

		const left = document.createElement('div');
		left.className = 'd-flex align-items-center gap-2';

const numberSpan = document.createElement('span');
		numberSpan.className = 'badge bg-secondary';
		numberSpan.textContent = (idx + 1).toString();
		left.appendChild(numberSpan);

		const checkbox = document.createElement('input');
		checkbox.type = 'checkbox';
		checkbox.className = 'form-check-input';
		checkbox.checked = todo.completed;
		checkbox.addEventListener('change', () => {
			todo.completed = checkbox.checked;
			saveTodos();
			renderTodos();
		});

		const titleSpan = document.createElement('span');
		titleSpan.textContent = todo.title;
		if (todo.completed) {
			titleSpan.style.textDecoration = 'line-through';
			titleSpan.classList.add('text-muted');
		}

		left.appendChild(checkbox);
		left.appendChild(titleSpan);

		if (todo.dueDate) {
			const due = document.createElement('small');
			due.className = 'ms-2 text-secondary';
			due.textContent = `Due: ${todo.dueDate.toLocaleDateString()}`;
			left.appendChild(due);
		}

		const delBtn = document.createElement('button');
		delBtn.className = 'btn btn-sm btn-danger';
		delBtn.textContent = 'Delete';
		delBtn.onclick = () => {
			todos.splice(idx, 1);
			saveTodos();
			renderTodos();
		};

		li.appendChild(left);
		li.appendChild(delBtn);
		todoList.appendChild(li);
	});
	if (todoEmpty) {
		if (todos.length === 0) {
			todoEmpty.classList.remove('d-none');
		} else {
			todoEmpty.classList.add('d-none');
		}
	}
}

todoForm.addEventListener('submit', (e) => {
	e.preventDefault();
	const title = todoTitle.value.trim();
	if (!title) return;
	let dueDate: Date | undefined = undefined;
	if (todoDueDate.value) {
		dueDate = new Date(todoDueDate.value);
	}
	todos.push({ title, completed: false, dueDate });
	saveTodos();
	todoTitle.value = '';
	todoDueDate.value = '';
	renderTodos();
});

renderTodos();