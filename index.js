var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function loadTodos() {
    var data = localStorage.getItem('todos');
    if (!data)
        return [];
    try {
        var arr = JSON.parse(data);
        return arr.map(function (t) { return (__assign(__assign({}, t), { dueDate: t.dueDate ? new Date(t.dueDate) : undefined })); });
    }
    catch (_a) {
        return [];
    }
}
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}
var todos = loadTodos();
var todoForm = document.getElementById('todo-form');
var todoTitle = document.getElementById('todo-title');
var todoDueDate = document.getElementById('todo-dueDate');
var todoList = document.getElementById('todo-list');
var todoEmpty = document.getElementById('todo-empty');
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach(function (todo, idx) {
        var li = document.createElement('li');
        li.className = 'list-group-item d-flex align-items-center justify-content-between';
        var left = document.createElement('div');
        left.className = 'd-flex align-items-center gap-2';
        var numberSpan = document.createElement('span');
        numberSpan.className = 'badge bg-secondary';
        numberSpan.textContent = (idx + 1).toString();
        left.appendChild(numberSpan);
        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'form-check-input';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', function () {
            todo.completed = checkbox.checked;
            saveTodos();
            renderTodos();
        });
        var titleSpan = document.createElement('span');
        titleSpan.textContent = todo.title;
        if (todo.completed) {
            titleSpan.style.textDecoration = 'line-through';
            titleSpan.classList.add('text-muted');
        }
        left.appendChild(checkbox);
        left.appendChild(titleSpan);
        if (todo.dueDate) {
            var due = document.createElement('small');
            due.className = 'ms-2 text-secondary';
            due.textContent = "Due: ".concat(todo.dueDate.toLocaleDateString());
            left.appendChild(due);
        }
        var delBtn = document.createElement('button');
        delBtn.className = 'btn btn-sm btn-danger';
        delBtn.textContent = 'Delete';
        delBtn.onclick = function () {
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
        }
        else {
            todoEmpty.classList.add('d-none');
        }
    }
}
todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var title = todoTitle.value.trim();
    if (!title)
        return;
    var dueDate = undefined;
    if (todoDueDate.value) {
        dueDate = new Date(todoDueDate.value);
    }
    todos.push({ title: title, completed: false, dueDate: dueDate });
    saveTodos();
    todoTitle.value = '';
    todoDueDate.value = '';
    renderTodos();
});
renderTodos();
