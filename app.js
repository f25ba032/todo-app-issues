// かんたんTODOアプリ
// 授業用の出発点です。わざとシンプルに作ってあります。
// 改善は GitHub の Issue を1つずつ担当して進めてください。

let tasks = [];
let nextId = 1;
let searchKeyword = '';

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const searchInput = document.getElementById('search-input');
const list = document.getElementById('task-list');
const count = document.getElementById('count');

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isOverdueTask(task, todayStr) {
  if (!task || task.done || !task.dueDate) return false;
  return task.dueDate < todayStr;
}

function getFilteredTasks(taskList) {
  const normalizedKeyword = searchKeyword.trim();
  if (!normalizedKeyword) return taskList;

  return taskList.filter((task) =>
    String(task.title || '').includes(normalizedKeyword)
  );
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  tasks.push({
    id: nextId,
    title: title,
    done: false,
    dueDate: '' 
  });
  nextId += 1;
  input.value = '';
  render();
});

if (searchInput) {
  searchInput.addEventListener('input', (event) => {
    searchKeyword = event.target.value;
    render();
  });
}

function render() {
  list.innerHTML = '';

  const todayStr = getTodayString();
  const visibleTasks = getFilteredTasks(tasks);

  visibleTasks.forEach((task) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    if (isOverdueTask(task, todayStr)) {
      li.classList.add('overdue');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      render();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.title;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(checkbox, span, deleteButton);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  count.textContent = `タスク：${tasks.length}件 ／ 完了：${doneCount}件`;
}

render();