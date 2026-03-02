// js/script.js
// Lista de tarefas simples — usa funções e validação conforme AV1
const tarefas = [];

// Seletores
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const feedbackEl = document.querySelector('#feedback');
const listEl = document.querySelector('#task-list');
const pendingEl = document.querySelector('#pending-count');

// Função para validar texto
function validarTarefa(texto) {
  if (!texto) return { ok: false, msg: 'Tarefa vazia' };
  const clean = texto.trim();
  if (clean === '') return { ok: false, msg: 'Tarefa não pode ser vazia' };
  return { ok: true, texto: clean };
}

// Renderiza a lista de tarefas
function renderTarefas() {
  // limpa
  listEl.innerHTML = '';
  // atualiza contador de pendentes
  const pendentes = tarefas.filter(t => !t.done).length;
  if (pendingEl) {
    pendingEl.textContent = pendentes === 0 ? 'Nenhuma tarefa pendente' : `${pendentes} tarefa${pendentes > 1 ? 's' : ''} pendente${pendentes > 1 ? 's' : ''}`;
  }
  // renderiza cada tarefa
  tarefas.forEach((tarefa, idx) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (tarefa.done ? ' task-completed' : '');

    const span = document.createElement('p');
    span.className = 'task-text';
    span.textContent = tarefa.texto;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'btn';
    toggleBtn.textContent = tarefa.done ? 'Desfazer' : 'Concluir';
    toggleBtn.addEventListener('click', () => {
      tarefas[idx].done = !tarefas[idx].done;
      renderTarefas();
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn--danger';
    delBtn.textContent = 'Excluir';
    delBtn.addEventListener('click', () => {
      tarefas.splice(idx, 1);
      renderTarefas();
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(actions);
    listEl.appendChild(li);
  });
}

// Limpa feedback
function limparFeedback() {
  feedbackEl.textContent = '';
}

// Evento de submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  limparFeedback();
  const valor = input.value;
  const res = validarTarefa(valor);
  if (!res.ok) {
    feedbackEl.textContent = res.msg;
    return;
  }
  // adiciona
  tarefas.push({ texto: res.texto, done: false });
  input.value = '';
  renderTarefas();
});

// Limpar mensagem quando usuário digita
input.addEventListener('input', () => {
  if (feedbackEl.textContent) limparFeedback();
});

// render inicial
renderTarefas();
