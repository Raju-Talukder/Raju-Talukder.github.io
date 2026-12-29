/* Progressive enhancement. Until this script runs every post is an ordinary, visible link. */
(function () {
  'use strict';
  const archive = document.getElementById('rt-blog');
  if (!archive) return;
  const find = id => archive.querySelector('#rt-' + id);
  const list = find('posts');
  const controls = find('tools');
  const search = find('query');
  const category = find('category');
  const sort = find('sort');
  const status = find('status');
  const clear = find('reset');
  const empty = find('empty');
  const more = find('more');
  const pageSize = 8;
  let shown = pageSize;
  const fold = value => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const records = Array.from(list.querySelectorAll('[data-post]'), (node, index) => {
    const groups = JSON.parse(node.dataset.groups || '[]') || [];
    const title = node.querySelector('h3').textContent.trim();
    const words = fold([title, node.dataset.terms, groups.join(' ')].join(' '));
    return { node, index, title, groups, words, minutes: Number(node.dataset.minutes) };
  });
  const known = new Map();
  for (const record of records) for (const group of record.groups) known.set(group, (known.get(group) || 0) + 1);
  for (const [key,count] of Array.from(known).sort((a,b) => a[0].localeCompare(b[0]))) {
    const option = document.createElement('option');
    option.value = key;
    option.textContent = key.replace(/-/g, ' ') + ' (' + count + ')';
    category.appendChild(option);
  }
  function update() {
    const tokens = fold(search.value).split(' ').filter(Boolean);
    const group = category.value;
    const matching = records.filter(r => (!group || r.groups.includes(group)) && tokens.every(t => r.words.includes(t)));
    if (sort.value === 'old') matching.reverse();
    if (sort.value === 'short') matching.sort((a,b) => a.minutes-b.minutes || a.index-b.index);
    if (sort.value === 'az') matching.sort((a,b) => a.title.localeCompare(b.title, 'en', {numeric:true}));
    records.forEach(r => { r.node.hidden = true; });
    const count = matching.length;
    const visible = matching.slice(0,shown);
    for (const record of visible) {
      record.node.hidden = false;
      list.appendChild(record.node);
    }
    status.textContent = count === 0 ? 'No matching posts' : 'Showing ' + visible.length + ' of ' + count + (count === 1 ? ' post' : ' posts');
    empty.hidden = count !== 0;
    more.hidden = count <= shown;
    clear.hidden = !search.value && !group && sort.value === 'new';
    return visible;
  }
  function restart() { shown = pageSize; update(); }
  function reset() {
    search.value = ''; category.value = ''; sort.value = 'new';
    restart(); search.focus();
  }
  search.addEventListener('input', restart);
  category.addEventListener('change', restart);
  sort.addEventListener('change', restart);
  clear.addEventListener('click', reset);
  find('reset-empty').addEventListener('click', reset);
  more.addEventListener('click', () => {
    const previous = shown;
    shown += pageSize;
    const visible = update();
    if (visible[previous]) visible[previous].node.querySelector('a').focus();
  });
  // Preserve links to category sections from the earlier archive.
  function followCategory() {
    let name;
    try { name = fold(decodeURIComponent(location.hash.slice(1))); } catch (_) { return; }
    const key = Array.from(known.keys()).find(k => fold(k) === name);
    if (key) { category.value = key; search.value = ''; restart(); }
  }
  window.addEventListener('hashchange',followCategory);
  restart(); followCategory();
  controls.hidden = false;
  find('results').hidden = false;
})();
