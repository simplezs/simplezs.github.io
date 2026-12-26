/* 汇集主页 - 渲染、筛选、主题与本地/线上链接自动切换 */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/i.test(location.hostname) ||
    location.protocol === 'file:';

  const state = {
    category: '全部',
    keyword: '',
    theme: localStorage.getItem('hub-theme') || 'light',
  };

  const STATUS_TEXT = { online: '已上线', dev: '开发中', planned: '规划中' };
  const CATEGORIES = ['全部', '游戏', '工具'];

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  let toastTimer;
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    $('themeToggle').textContent = state.theme === 'dark' ? '☀️' : '🌙';
    document.querySelector('meta[name="theme-color"]').content =
      state.theme === 'dark' ? '#141821' : '#f9f3e8';
  }

  // 本地预览时指向同级目录（../<id>/），线上指向 https://simplezs.github.io/<id>/
  function appUrl(id) {
    return isLocal ? `../${encodeURIComponent(id)}/` : `https://simplezs.github.io/${encodeURIComponent(id)}/`;
  }
  function repoUrl(id) {
    return `https://github.com/simplezs/${encodeURIComponent(id)}`;
  }

  function renderFilters() {
    const counts = { 全部: (window.CATALOG || []).length };
    for (const item of window.CATALOG || []) counts[item.category] = (counts[item.category] || 0) + 1;
    $('filters').innerHTML = CATEGORIES.map((c) => `
      <button class="filter-btn${c === state.category ? ' active' : ''}" type="button" data-cat="${c}">
        ${c}${counts[c] ? ` (${counts[c]})` : ''}
      </button>`).join('');
  }

  function renderStats() {
    const list = window.CATALOG || [];
    $('statTotal').innerHTML = `<b>${list.length}</b> 个作品`;
    $('statOnline').innerHTML = `<b>${list.filter((x) => x.status === 'online').length}</b> 个已上线`;
    $('statMode').textContent = isLocal ? '本地预览模式' : '线上发布模式';
  }

  function render() {
    const kw = state.keyword.trim().toLowerCase();
    const list = (window.CATALOG || []).filter((item) => {
      if (state.category !== '全部' && item.category !== state.category) return false;
      if (!kw) return true;
      return [item.name, item.desc, item.category, ...(item.tags || [])]
        .join(' ').toLowerCase().includes(kw);
    });

    if (!list.length) {
      $('grid').innerHTML = '<div class="empty">🔍 没有匹配的作品，试试换个关键词或分类</div>';
      return;
    }

    $('grid').innerHTML = list.map((item) => {
      const online = item.status === 'online';
      const url = appUrl(item.id);
      return `
        <article class="card">
          <div class="card-head">
            <div class="card-icon">${escapeHtml(item.icon || '📦')}</div>
            <div>
              <div class="card-title">${escapeHtml(item.name)}</div>
              <div class="card-sub">${escapeHtml(item.category)}${item.updated ? ' · ' + escapeHtml(item.updated) : ''}</div>
            </div>
            <span class="status ${escapeHtml(item.status || 'planned')}" style="margin-left:auto">${STATUS_TEXT[item.status] || '规划中'}</span>
          </div>
          <p class="card-desc">${escapeHtml(item.desc || '')}</p>
          <div class="tags">${(item.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>
          <div class="card-foot">
            ${online
              ? `<a class="btn btn-primary" href="${url}" ${isLocal ? '' : 'target="_blank" rel="noopener"'}>打开使用 ↗</a>`
              : `<button class="btn btn-primary" type="button" disabled>敬请期待</button>`}
            <a class="btn btn-sm" href="${repoUrl(item.id)}" target="_blank" rel="noopener">源码 ↗</a>
          </div>
        </article>`;
    }).join('');
  }

  $('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('hub-theme', state.theme);
    applyTheme();
  });

  $('filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.category = b.dataset.cat;
    renderFilters();
    render();
  });

  $('searchInput').addEventListener('input', (e) => {
    state.keyword = e.target.value;
    render();
  });

  applyTheme();
  renderStats();
  renderFilters();
  render();
})();
