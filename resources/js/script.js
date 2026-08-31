const dialog = document.querySelector('#task-dialog');
const form = document.querySelector('#task-form');
const taskName = document.querySelector('#task-name');
const taskList = document.querySelector('#task-list');
const toast = document.querySelector('#toast');

function openTaskDialog() {
  dialog.showModal();
  setTimeout(() => taskName.focus(), 100);
}

document.querySelector('#new-task').addEventListener('click', openTaskDialog);
document.querySelector('#add-task').addEventListener('click', openTaskDialog);

form.addEventListener('submit', (event) => {
  if (event.submitter?.value === 'cancel' || !taskName.value.trim()) return;
  event.preventDefault();
  const task = document.createElement('article');
  task.className = 'task';
  task.dataset.task = taskName.value.trim();
  task.innerHTML = `<button class="check" aria-label="Complete task"></button><div class="task-body"><div class="task-title"><h3></h3><span class="tag personal">New</span></div><p>Added to your plan for today</p><div class="meta"><span>▣ Today</span><span>◷ 30m</span></div></div>`;
  task.querySelector('h3').textContent = taskName.value.trim();
  taskList.append(task);
  taskName.value = '';
  dialog.close();
  showToast('Task added to your day');
});

taskList.addEventListener('click', (event) => {
  const button = event.target.closest('.check');
  if (!button) return;
  const task = button.closest('.task');
  task.classList.toggle('done');
  if (task.classList.contains('done')) showToast('Task completed');
});

function showToast(message) {
  toast.querySelector('small').textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelector('#start-focus').addEventListener('click', (event) => {
  event.currentTarget.innerHTML = 'Focus mode on <span>✓</span>';
  showToast('Notifications paused for 90 minutes');
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector('.search input').focus();
  }
});
