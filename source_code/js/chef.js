/* Dar Zellige — Kitchen view (chef). Front-end only, data from RestaurantStore. */
(function () {
  'use strict';
  const Store = window.RestaurantStore;
  const $ = (id) => document.getElementById(id);
  const LANG_KEY = 'dz.v1.lang';
  const I18N = {
    en: { title: 'Kitchen', signIn: 'Sign in', home: 'Back to portal', mode: 'Light / dark', logout: 'Sign out',
      new: 'To do', preparing: 'In progress', ready: 'Ready to serve', empty: 'No orders here.',
      start: 'Start', done: 'Done', undo: 'Undo', allDone: 'Mark order done', cooked: 'Nothing left to cook.',
      takeaway: 'Takeaway', drive: 'Drive-thru', min: 'min', denied: 'This account cannot open the kitchen.' },
    fr: { title: 'Cuisine', signIn: 'Connexion', home: 'Retour au portail', mode: 'Clair / sombre', logout: 'Déconnexion',
      new: 'À faire', preparing: 'En cours', ready: 'Prêtes à servir', empty: 'Aucune commande.',
      start: 'Commencer', done: 'Terminé', undo: 'Annuler', allDone: 'Commande terminée', cooked: 'Plus rien à cuisiner.',
      takeaway: 'À emporter', drive: 'Drive', min: 'min', denied: 'Ce compte n’a pas accès à la cuisine.' }
  };
  let lang = localStorage.getItem(LANG_KEY) === 'fr' ? 'fr' : 'en';
  const t = (key) => I18N[lang][key];
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const allowed = (role) => ['chef', 'admin', 'manager'].includes(role);
  const stateOf = (order, item) => (order.status === 'ready' ? 'done' : item.kitchenStatus || 'todo');

  const button = (order, index, state, label, style) =>
    `<button type="button" class="btn btn-sm ${style}" data-order="${esc(order.id)}" data-index="${index}" data-state="${state}">${t(label)}</button>`;

  function ticket(order, menu) {
    const age = Math.max(0, Math.floor((Date.now() - new Date(order.createdAt)) / 60000));
    const limit = Math.max(...order.items.map((i) => (menu.find((d) => d.id === i.dishId) || {}).prepTime || 15));
    const where = order.tableLabel || t(order.type) || order.type;
    const lines = order.items.map((item, i) => {
      const state = stateOf(order, item);
      const actions = state === 'todo' ? button(order, i, 'wip', 'start', 'btn-secondary') + button(order, i, 'done', 'done', 'btn-primary')
        : state === 'wip' ? button(order, i, 'todo', 'undo', 'btn-ghost') + button(order, i, 'done', 'done', 'btn-primary')
        : button(order, i, 'wip', 'undo', 'btn-ghost');
      return `<div class="line is-${state}"><div class="line-name">${Number(item.qty)} × ${esc(item.name)}
        ${item.notes ? `<span class="note">${esc(item.notes)}</span>` : ''}</div><div class="line-actions">${actions}</div></div>`;
    }).join('');
    return `<article class="ticket ${order.status !== 'ready' && age > limit ? 'is-late' : ''}">
      <div class="ticket-top"><h3>${esc(where)}</h3><span>${esc(order.id)} · <span class="age">${age} ${t('min')}</span></span></div>
      ${order.note ? `<span class="note">${esc(order.note)}</span>` : ''}${lines}
      ${order.status !== 'ready' ? button(order, 'all', 'done', 'allDone', 'btn-dark') : ''}</article>`;
  }

  function render() {
    const session = Store.getSession();
    const ok = session && allowed(session.role);
    $('gate').hidden = ok;
    $('app').hidden = !ok;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
    if (!ok) return;
    $('who').textContent = session.name;
    $('lang').textContent = lang === 'en' ? 'Français' : 'English';
    const menu = Store.getMenu();
    const orders = Store.getOrders()
      .filter((o) => ['new', 'preparing', 'ready'].includes(o.status))
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    const totals = {};
    orders.forEach((o) => o.items.forEach((i) => {
      if (stateOf(o, i) !== 'done') totals[i.name] = (totals[i.name] || 0) + Number(i.qty);
    }));
    $('prep').innerHTML = Object.entries(totals).sort((a, b) => b[1] - a[1])
      .map(([name, qty]) => `<li><b>${qty}</b>${esc(name)}</li>`).join('') || `<li>${t('cooked')}</li>`;

    $('board').innerHTML = ['new', 'preparing', 'ready'].map((status) => {
      const list = orders.filter((o) => o.status === status);
      return `<section class="column"><h2>${t(status)} (${list.length})</h2>${list.map((o) => ticket(o, menu)).join('') || `<p>${t('empty')}</p>`}</section>`;
    }).join('');
  }

  $('board').addEventListener('click', (e) => {
    const b = e.target.closest('[data-order]');
    if (!b) return;
    try {
      Store.setItemStatus(b.dataset.order, b.dataset.index === 'all' ? null : Number(b.dataset.index), b.dataset.state);
    } catch (error) {
      render();
    }
  });
  $('gate').addEventListener('submit', (e) => {
    e.preventDefault();
    const result = Store.login($('user').value, $('pass').value);
    if (!result.ok) $('error').textContent = result.error;
    else if (!allowed(result.account.role)) { Store.logout(); $('error').textContent = t('denied'); }
    else { $('error').textContent = ''; $('pass').value = ''; render(); }
  });
  $('lang').addEventListener('click', () => { lang = lang === 'en' ? 'fr' : 'en'; localStorage.setItem(LANG_KEY, lang); render(); });
  $('mode').addEventListener('click', () => {
    Store.saveSettings({ theme: { mode: Store.getSettings().theme.mode === 'dark' ? 'light' : 'dark' } });
  });
  $('logout').addEventListener('click', () => { Store.logout(); window.location.href = 'index.html'; });

  Store.subscribe(render);
  setInterval(render, 30000);
  render();
})();
