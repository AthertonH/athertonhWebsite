(function () {
  var data = window.SITE_DATA;
  var nav = document.querySelector('.group-0');
  var anchor = document.querySelector('.group-2');
  if (!data || !nav || !anchor) return;

  var QUERY = [
    ['k', 'SELECT'], [null, ' *\n'],
    ['k', 'FROM'], [null, '\n    '], ['t', 'dbo.Expertise'], [null, ' a\n'],
    [null, '    '], ['k', 'LEFT JOIN'], [null, ' '], ['t', 'dbo.Education'], [null, ' b '], ['k', 'ON'], [null, '\n        a.Name = b.Name\n'],
    [null, '    '], ['k', 'LEFT JOIN'], [null, ' '], ['t', 'dbo.Projects'], [null, ' c '], ['k', 'ON'], [null, '\n        a.Name = c.Name\n'],
    [null, '    '], ['k', 'LEFT JOIN'], [null, ' '], ['t', 'dbo.Experience'], [null, ' d '], ['k', 'ON'], [null, '\n        a.Name = d.Name\n'],
    [null, '    '], ['k', 'LEFT JOIN'], [null, ' '], ['t', 'dbo.Certification'], [null, ' e '], ['k', 'ON'], [null, '\n        a.Name = e.Name\n'],
    ['k', 'WHERE'], [null, '\n    a.Name = '], ['s', "'Harrison Atherton'"], [null, ';']
  ];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var toggle = el('div', 'view_toggle');
  toggle.setAttribute('role', 'group');
  toggle.setAttribute('aria-label', 'View as');
  toggle.appendChild(el('span', 'view_label', 'View as'));
  var pageBtn = el('button', 'view_btn', 'Page');
  var sqlBtn = el('button', 'view_btn', 'SQL');
  pageBtn.type = sqlBtn.type = 'button';
  toggle.appendChild(pageBtn);
  toggle.appendChild(sqlBtn);
  nav.insertBefore(toggle, nav.querySelector('.nav_joke'));

  var view = el('section', 'sql_view');
  view.hidden = true;
  view.appendChild(el('p', 'sql_intro', 'This page is stored as database tables. The query below builds it, and each tab shows one section of the page.'));

  var editor = el('div', 'sql_editor');
  editor.appendChild(el('div', 'sql_bar', 'home.sql'));
  var code = el('pre', 'sql_code');
  QUERY.forEach(function (part) {
    var span = el('span', part[0] ? 'sql_' + part[0] : '', part[1]);
    code.appendChild(span);
  });
  editor.appendChild(code);
  view.appendChild(editor);

  var results = el('div', 'sql_editor');
  var tabs = el('div', 'sql_tabs');
  tabs.setAttribute('role', 'tablist');
  var scroll = el('div', 'sql_scroll');
  var message = el('div', 'sql_msg');
  var tabButtons = {};

  function show(name) {
    Object.keys(tabButtons).forEach(function (key) {
      var on = key === name;
      tabButtons[key].setAttribute('aria-selected', on ? 'true' : 'false');
      tabButtons[key].classList.toggle('on', on);
    });
    var set = data[name];
    var table = el('table', 'sql_grid');
    var head = el('tr');
    head.appendChild(el('th', 'sql_rn'));
    set.columns.forEach(function (c) { head.appendChild(el('th', '', c)); });
    table.appendChild(head);
    set.rows.forEach(function (row, i) {
      var tr = el('tr');
      tr.appendChild(el('td', 'sql_rn', String(i + 1)));
      row.forEach(function (cell) {
        tr.appendChild(cell === null ? el('td', 'sql_null', 'NULL') : el('td', '', String(cell)));
      });
      table.appendChild(tr);
    });
    scroll.textContent = '';
    scroll.appendChild(table);
    message.textContent = '(' + set.rows.length + ' rows affected)';
  }

  Object.keys(data).forEach(function (name) {
    var b = el('button', 'sql_tab', name);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.addEventListener('click', function () { show(name); });
    tabButtons[name] = b;
    tabs.appendChild(b);
  });
  results.appendChild(tabs);
  results.appendChild(scroll);
  results.appendChild(message);
  view.appendChild(results);
  anchor.parentNode.insertBefore(view, anchor.nextSibling);

  function setView(mode) {
    var sql = mode === 'sql';
    document.body.classList.toggle('view_sql', sql);
    view.hidden = !sql;
    pageBtn.setAttribute('aria-pressed', sql ? 'false' : 'true');
    sqlBtn.setAttribute('aria-pressed', sql ? 'true' : 'false');
    if (window.history && history.replaceState) {
      history.replaceState(null, '', sql ? '#sql' : window.location.pathname + window.location.search);
    }
  }

  pageBtn.addEventListener('click', function () { setView('page'); });
  sqlBtn.addEventListener('click', function () { setView('sql'); });

  show('Experience');
  setView(window.location.hash === '#sql' ? 'sql' : 'page');
})();
