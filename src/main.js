import { sections } from './data/checklist.js';
import { supabase, isConfigured } from './services/supabase.js';
import './styles/style.css';

const app = document.querySelector('#app');
const totalItems = sections.reduce((sum, section) => sum + section.items.length, 0);
let completed = new Set();
let notesValue = '';
let channel = null;
let busy = false;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function renderShell() {
  app.innerHTML = `
    <div class="container">
      <header class="hero">
        <div class="eyebrow">Um carinho em cada detalhe</div>
        <h1>Nosso Enxoval <span>2027</span></h1>
        <p class="subtitle">Menino · 06 de março de 2027 · Viterbo, Itália</p>
      </header>

      <section class="progress-card" aria-label="Progresso geral">
        <div class="progress-top">
          <div><div class="progress-title">Progresso do enxoval</div><div class="progress-caption" id="progress-count">0 de ${totalItems} itens concluídos</div></div>
          <strong class="percentage" id="percentage">0%</strong>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="progress-track"><div class="progress-fill" id="progress-fill"></div></div>
        <div class="meta-grid">
          <div><small>Período</small><b>0 a 3 meses</b></div>
          <div><small>Alimentação</small><b>Peito + fórmula</b></div>
          <div><small>Estação</small><b>Fim do inverno</b></div>
          <div><small>Casa</small><b>Com aquecimento</b></div>
        </div>
        <div class="sync-status" id="sync-status"><span class="status-dot"></span><span>Conectando ao checklist compartilhado...</span></div>
      </section>

      <div class="toolbar">
        <button class="button secondary" id="print-button" type="button">Imprimir</button>
        <button class="button secondary" id="refresh-button" type="button">Atualizar</button>
      </div>

      <div id="sections"></div>

      <section class="notes-card">
        <div class="section-heading"><div><h2>Anotações do casal</h2><p>Ideias, itens que faltam, tamanhos ou marcas.</p></div><span class="note-icon">✎</span></div>
        <textarea id="shared-notes" placeholder="Escrevam aqui as anotações do enxoval..."></textarea>
        <div class="notes-status" id="notes-status">As anotações serão compartilhadas entre vocês.</div>
      </section>

      <aside class="tip"><strong>Dica para economizar</strong><br>Priorize o tamanho 56 e compre poucas peças tamanho 50. Complete o tamanho 62 conforme o crescimento. Evite grandes estoques de fraldas ou fórmula antes de conhecer as necessidades do bebê.</aside>
      <aside class="safety"><strong>Segurança do sono</strong><br>Coloque o bebê para dormir de barriga para cima, em superfície firme e plana. Mantenha o berço livre de travesseiros, edredons, protetores acolchoados e mantas soltas. Escolha o saco de dormir conforme a temperatura real do quarto e as instruções do fabricante.</aside>
      <footer>Feito com carinho para a chegada do bebê. 💙<br><span>Quem tiver o link poderá visualizar e alterar o checklist.</span></footer>
    </div>`;

  document.getElementById('print-button').addEventListener('click', () => window.print());
  document.getElementById('refresh-button').addEventListener('click', loadAll);
  renderSections();
  document.getElementById('shared-notes').addEventListener('input', handleNotesInput);
}

function renderSections() {
  const container = document.getElementById('sections');
  container.innerHTML = sections.map(section => `
    <section class="section-card">
      <div class="section-heading">
        <div><h2>${escapeHtml(section.title)}</h2><p>${section.items.length} itens</p></div>
        <span class="section-progress" id="section-progress-${section.id}">0/${section.items.length}</span>
      </div>
      <ul class="checklist">
        ${section.items.map(item => `
          <li>
            <label class="check-row">
              <input type="checkbox" data-item-id="${item.id}" aria-label="${escapeHtml(item.label)}">
              <span class="checkmark" aria-hidden="true"></span>
              <span class="item-label">${escapeHtml(item.label)}</span>
            </label>
          </li>`).join('')}
      </ul>
    </section>`).join('');

  container.querySelectorAll('input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', () => setItem(input.dataset.itemId, input.checked));
  });
}

function setStatus(message, kind = 'neutral') {
  const el = document.getElementById('sync-status');
  if (!el) return;
  el.className = `sync-status ${kind}`;
  el.innerHTML = `<span class="status-dot"></span><span>${escapeHtml(message)}</span>`;
}

function updateProgress() {
  const done = completed.size;
  const percent = Math.round(done / totalItems * 100);
  document.getElementById('percentage').textContent = `${percent}%`;
  document.getElementById('progress-count').textContent = `${done} de ${totalItems} itens concluídos`;
  document.getElementById('progress-fill').style.width = `${percent}%`;
  document.getElementById('progress-track').setAttribute('aria-valuenow', percent);

  sections.forEach(section => {
    const sectionDone = section.items.filter(item => completed.has(item.id)).length;
    document.getElementById(`section-progress-${section.id}`).textContent = `${sectionDone}/${section.items.length}`;
  });

  document.querySelectorAll('input[data-item-id]').forEach(input => {
    input.checked = completed.has(input.dataset.itemId);
    input.closest('.check-row')?.classList.toggle('is-complete', input.checked);
  });
}

async function loadAll() {
  if (!isConfigured) {
    setStatus('Falta configurar a conexão com o Supabase. Veja o README.', 'warning');
    return;
  }
  try {
    const [{ data: rows, error: itemsError }, { data: note, error: noteError }] = await Promise.all([
      supabase.from('checklist_items').select('id, completed'),
      supabase.from('shared_notes').select('content').eq('id', 1).maybeSingle()
    ]);
    if (itemsError) throw itemsError;
    if (noteError) throw noteError;

    completed = new Set((rows || []).filter(row => row.completed).map(row => row.id));
    updateProgress();

    const notes = document.getElementById('shared-notes');
    if (document.activeElement !== notes) {
      notes.value = note?.content || '';
      notesValue = notes.value;
    }
    setStatus('Sincronizado · alterações compartilhadas em tempo real', 'success');
  } catch (error) {
    console.error(error);
    setStatus('Não foi possível carregar os dados. Confira a configuração do Supabase.', 'error');
  }
}

async function setItem(id, value) {
  const previous = new Set(completed);
  if (value) completed.add(id); else completed.delete(id);
  updateProgress();
  try {
    const { error } = await supabase.from('checklist_items').upsert(
      { id, completed: value, updated_at: new Date().toISOString() },
      { onConflict: 'id' }
    );
    if (error) throw error;
    setStatus('Alteração salva e compartilhada', 'success');
  } catch (error) {
    console.error(error);
    completed = previous;
    updateProgress();
    setStatus('Erro ao salvar. Tente novamente.', 'error');
  }
}

let notesTimer;
async function handleNotesInput(event) {
  const value = event.target.value;
  notesValue = value;
  document.getElementById('notes-status').textContent = 'Salvando...';
  clearTimeout(notesTimer);
  notesTimer = setTimeout(async () => {
    try {
      const { error } = await supabase.from('shared_notes').upsert(
        { id: 1, content: value, updated_at: new Date().toISOString() },
        { onConflict: 'id' }
      );
      if (error) throw error;
      document.getElementById('notes-status').textContent = 'Anotações compartilhadas salvas.';
    } catch (error) {
      console.error(error);
      document.getElementById('notes-status').textContent = 'Não foi possível salvar as anotações.';
    }
  }, 650);
}

function subscribeRealtime() {
  if (!isConfigured) return;
  channel = supabase.channel('shared-enxoval-room')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'checklist_items' }, payload => {
      const row = payload.new;
      if (!row?.id) return;
      if (row.completed) completed.add(row.id); else completed.delete(row.id);
      updateProgress();
      setStatus('Atualizado em tempo real', 'success');
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'shared_notes' }, payload => {
      const value = payload.new?.content ?? '';
      const notes = document.getElementById('shared-notes');
      if (document.activeElement !== notes) {
        notes.value = value;
        notesValue = value;
      }
      document.getElementById('notes-status').textContent = 'Anotações atualizadas pelo outro participante.';
    })
    .subscribe(status => {
      if (status === 'SUBSCRIBED') setStatus('Conectado · sincronização em tempo real ativa', 'success');
    });
}

renderShell();
if (isConfigured) {
  loadAll();
  subscribeRealtime();
} else {
  setStatus('Configure as variáveis do Supabase para ativar o compartilhamento.', 'warning');
}
