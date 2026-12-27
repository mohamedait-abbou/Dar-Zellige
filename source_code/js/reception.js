/* Dar Zellige — Reception view. Front-end only, data from RestaurantStore. */
(function () {
  'use strict';
  const Store = window.RestaurantStore;
  const $ = (id) => document.getElementById(id);
  const LANG_KEY = 'dz.v1.lang';
  const I18N = {
    en: { title: 'Reception', signIn: 'Sign in', home: 'Back to portal', mode: 'Light / dark', logout: 'Sign out',
      calls: 'Guest calls', serve: 'Ready to serve', bills: 'To collect', tables: 'Tables', empty: 'Nothing waiting.',
      resolve: 'Handled', served: 'Served', cash: 'Cash', card: 'Card', free: 'Free', occupied: 'Occupied',
      reserved: 'Reserved', cleaning: 'Cleaning', takeaway: 'Takeaway', drive: 'Drive-thru', paid: 'Paid',
      denied: 'This account cannot open reception.' },
    fr: { title: 'Réception', signIn: 'Connexion', home: 'Retour au portail', mode: 'Clair / sombre', logout: 'Déconnexion',
      calls: 'Appels clients', serve: 'Prêtes à servir', bills: 'À encaisser', tables: 'Tables', empty: 'Rien en attente.',
      resolve: 'Traité', served: 'Servie', cash: 'Espèces', card: 'Carte', free: 'Libre', occupied: 'Occupée',
      reserved: 'Réservée', cleaning: 'Nettoyage', takeaway: 'À emporter', drive: 'Drive', paid: 'Payée',
      denied: 'Ce compte n’a pas accès à la réception.' }
  };
  let lang = localStorage.getItem(LANG_KEY) === 'fr' ? 'fr' : 'en';
  const t = (key) => I18N[lang][key] || key;
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const allowed = (role) => ['reception', 'admin', 'manager'].includes(role);
  const button = (action, id, label, style) =>
    `<button type="button" class="btn btn-sm ${style}" data-action="${action}" data-id="${esc(id)}">${t(label)}</button>`;
  const card = (title, meta, body) =>
    `<article class="ticket"><div class="ticket-top"><h3>${esc(title)}</h3><span>${esc(meta)}</span></div>${body}</article>`;
  const where = (o) => o.tableLabel || t(o.type);
  const lines = (o) => o.items.map((i) => `<div class="line">${Number(i.qty)} × ${esc(i.name)}</div>`).join('');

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
    const orders = Store.getOrders();
    const calls = Store.getCalls().filter((c) => c.status === 'open');
    const ready = orders.filter((o) => o.status === 'ready');
    const bills = orders.filter((o) => o.payment.status !== 'paid' && !['completed', 'cancelled'].includes(o.status));
    const columns = [
      ['calls', calls.map((c) => card(c.tableLabel, Store.formatTime(c.createdAt),
        `<p>${esc(c.reason)}</p>${c.note ? `<span class="note">${esc(c.note)}</span>` : ''}${button('resolve', c.id, 'resolve', 'btn-primary')}`))],
      ['serve', ready.map((o) => card(where(o), o.id, lines(o) + button('serve', o.id, 'served', 'btn-primary')))],
      ['bills', bills.map((o) => card(where(o), o.id,
        `${lines(o)}<p><b>${esc(Store.formatMoney(o.totals.total))}</b></p><div class="line-actions">${button('cash', o.id, 'cash', 'btn-primary')}${button('card', o.id, 'card', 'btn-secondary')}</div>`))]
    ];
    $('summary').innerHTML = columns.map(([key, list]) => `<li><b>${list.length}</b>${t(key)}</li>`).join('');
    $('board').innerHTML = columns.map(([key, list]) =>
      `<section class="column"><h2>${t(key)}</h2>${list.join('') || `<p>${t('empty')}</p>`}</section>`).join('');
    $('tables').innerHTML = Store.getTables().map((table) => card(table.label, table.zone,
      `<select class="input" data-table="${esc(table.id)}" aria-label="${esc(table.label)}">${Store.tableStatuses
        .map((s) => `<option value="${s}" ${s === table.status ? 'selected' : ''}>${t(s)}</option>`).join('')}</select>`)).join('');
  }

  function act(action, id) {
    if (action === 'resolve') return Store.resolveCall(id);
    const order = Store.getOrders().find((o) => o.id === id);
    if (!order) return null;
    if (action === 'serve') return Store.setOrderStatus(id, order.payment.status === 'paid' ? 'completed' : 'served');
    // A served order is closed by payment; one still in the kitchen is only marked paid.
    if (order.status === 'served') return Store.payOrder(id, action);
    return Store.updateOrder(id, { payment: { status: 'paid', method: action, paidAt: new Date().toISOString() } });
  }

  $('board').addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]');
    if (b) act(b.dataset.action, b.dataset.id);
  });
  $('tables').addEventListener('change', (e) => {
    if (e.target.dataset.table) Store.setTableStatus(e.target.dataset.table, e.target.value);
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
  render();
})();
