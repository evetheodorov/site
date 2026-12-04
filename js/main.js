(() => {
  const COLUMNS_STORAGE_KEY = 'blue_nav_columns_v1';
  const MOBILE_COLUMNS_STORAGE_KEY = 'blue_nav_mobile_columns_v1';
  const DEFAULT_COLUMNS = 3;
  const DEFAULT_MOBILE_COLUMNS = 1;
  const MIN_COLUMNS = 1;
  const MAX_DESKTOP_COLUMNS = 6;
  const MAX_MOBILE_COLUMNS = 2;
  const DEFAULT_COLLAPSE_LIMIT = 8;
  const mobileMediaQuery = window.matchMedia('(max-width: 991px)');

  const config = window.SITE_CONFIG || {
    title: '蓝海导航',
    subtitle: '',
    createdAt: '2026-12-04T22:30:00+08:00',
    categories: []
  };

  // 当前交互状态：选中分类、搜索关键词、桌面/移动端每行展示数量、各分类展开状态
  const state = {
    activeCategory: 'all',
    keyword: '',
    columns: loadSavedColumns(COLUMNS_STORAGE_KEY, DEFAULT_COLUMNS, MAX_DESKTOP_COLUMNS),
    mobileColumns: loadSavedColumns(MOBILE_COLUMNS_STORAGE_KEY, DEFAULT_MOBILE_COLUMNS, MAX_MOBILE_COLUMNS),
    expandedCategories: {}
  };

  const els = {
    title: document.getElementById('site-title'),
    subtitle: document.getElementById('site-subtitle'),
    columnSelector: document.getElementById('column-selector'),
    searchInput: document.getElementById('search-input'),
    categoryTabs: document.getElementById('category-tabs'),
    navContainer: document.getElementById('nav-container'),
    emptyState: document.getElementById('empty-state'),
    uptimeClock: document.getElementById('uptime-clock')
  };

  function isMobile() {
    return mobileMediaQuery.matches;
  }

  function clampColumns(value, maxColumns, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(maxColumns, Math.max(MIN_COLUMNS, Math.round(num)));
  }

  function loadSavedColumns(storageKey, fallback, maxColumns) {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? clampColumns(raw, maxColumns, fallback) : fallback;
    } catch {
      return fallback;
    }
  }

  // 应用每行展示列数（桌面 1~6、移动端 1~2），同步更新 CSS 变量、布局方向与按钮状态
  function applyColumns(columns) {
    const mobile = isMobile();
    const maxColumns = mobile ? MAX_MOBILE_COLUMNS : MAX_DESKTOP_COLUMNS;
    const fallback = mobile ? DEFAULT_MOBILE_COLUMNS : DEFAULT_COLUMNS;
    const next = clampColumns(columns, maxColumns, fallback);

    if (mobile) {
      state.mobileColumns = next;
    } else {
      state.columns = next;
    }

    document.documentElement.style.setProperty('--grid-columns', String(next));
    if (els.navContainer) {
      const shouldStack = mobile ? next >= 2 : next >= 4;
      els.navContainer.classList.toggle('main-content__stacked', shouldStack);
    }

    try {
      const key = mobile ? MOBILE_COLUMNS_STORAGE_KEY : COLUMNS_STORAGE_KEY;
      localStorage.setItem(key, String(next));
    } catch {
      // 忽略无痕模式等存储限制
    }
    renderColumnSelector();
  }

  function renderColumnSelector() {
    if (!els.columnSelector) return;
    els.columnSelector.innerHTML = '';

    const mobile = isMobile();
    const maxColumns = mobile ? MAX_MOBILE_COLUMNS : MAX_DESKTOP_COLUMNS;
    const currentColumns = mobile ? state.mobileColumns : state.columns;

    for (let col = MIN_COLUMNS; col <= maxColumns; col += 1) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'header-columns__btn';
      if (currentColumns === col) {
        btn.classList.add('header-columns__btn-active');
      }
      btn.textContent = String(col);
      btn.title = `每行展示 ${col} 个`;
      btn.setAttribute('aria-pressed', String(currentColumns === col));
      btn.addEventListener('click', () => applyColumns(col));
      els.columnSelector.appendChild(btn);
    }
  }

  // 去掉协议和末尾斜杠，让卡片里的网址展示更简洁
  function formatDisplayUrl(url) {
    return (url || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }

  // 生成图标候选源：优先 Google 图标服务，其次站点根目录 favicon.ico
  function getFaviconCandidates(url) {
    try {
      const { hostname, origin } = new URL(url);
      return [
        `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`,
        `${origin}/favicon.ico`
      ];
    } catch {
      return [];
    }
  }

  // 创建站点图标容器；若所有图标都加载失败，则回退为网站首字母
  function createIconElement(item) {
    const wrapper = document.createElement('div');
    wrapper.className = 'main-content__item-icon';

    const fallbackText = (item.name || '?').trim().charAt(0).toUpperCase();

    // 支持直接配置 Emoji 作为图标
    if (item.icon && !/^(https?:\/\/|\.\/|\/)/.test(item.icon)) {
      wrapper.textContent = item.icon;
      return wrapper;
    }

    const candidates = item.icon ? [item.icon] : getFaviconCandidates(item.url);
    if (candidates.length === 0) {
      wrapper.textContent = fallbackText;
      return wrapper;
    }

    let index = 0;
    const img = document.createElement('img');
    img.className = 'main-content__item-icon-img';
    img.alt = `${item.name} 图标`;
    img.loading = 'lazy';

    const tryNextCandidate = () => {
      index += 1;
      if (index < candidates.length) {
        img.src = candidates[index];
      } else {
        wrapper.textContent = fallbackText;
      }
    };

    // Google s2/favicons 找不到图标时会返回 16x16 默认地球图，需视为失败并继续回退
    img.onload = () => {
      const currentSrc = candidates[index] || '';
      if (currentSrc.includes('google.com/s2/favicons') && img.naturalWidth <= 16) {
        tryNextCandidate();
      }
    };
    img.onerror = tryNextCandidate;

    img.src = candidates[index];
    wrapper.appendChild(img);
    return wrapper;
  }

  // 创建单个网站卡片（一个网站对应一个 item）
  function createSiteCard(item) {
    const card = document.createElement('a');
    card.className = 'main-content__item';
    card.href = item.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';

    card.appendChild(createIconElement(item));

    const info = document.createElement('div');
    info.className = 'main-content__item-info';

    const title = document.createElement('h3');
    title.className = 'main-content__item-title';
    title.textContent = item.name;
    info.appendChild(title);

    if (item.desc) {
      const desc = document.createElement('p');
      desc.className = 'main-content__item-desc';
      desc.textContent = item.desc;
      info.appendChild(desc);
    }

    const urlRow = document.createElement('div');
    urlRow.className = 'main-content__item-url';
    urlRow.textContent = formatDisplayUrl(item.url);
    urlRow.title = item.url;
    info.appendChild(urlRow);

    if (Array.isArray(item.tags) && item.tags.length > 0) {
      const tagsRow = document.createElement('div');
      tagsRow.className = 'main-content__item-tags';

      item.tags.slice(0, 3).forEach((tagText) => {
        const tag = document.createElement('span');
        tag.className = 'main-content__item-tag';
        tag.textContent = tagText;
        tagsRow.appendChild(tag);
      });

      info.appendChild(tagsRow);
    }

    card.appendChild(info);
    return card;
  }

  // 按名称、简介、网址和标签进行不区分大小写的关键词匹配
  function matchesKeyword(item, keyword) {
    if (!keyword) return true;

    const q = keyword.toLowerCase();
    const haystack = [
      item.name,
      item.desc || '',
      item.url || '',
      ...(Array.isArray(item.tags) ? item.tags : [])
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  }

  // 渲染顶部分类切换标签
  function renderTabs(categories) {
    els.categoryTabs.innerHTML = '';

    const createTab = (id, label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'header-tab';
      if (state.activeCategory === id) {
        btn.classList.add('header-tab__active');
      }
      btn.textContent = label;
      btn.addEventListener('click', () => {
        state.activeCategory = id;
        render();
      });
      return btn;
    };

    els.categoryTabs.appendChild(createTab('all', '全部'));
    categories.forEach((cat) => {
      const label = `${cat.icon ? cat.icon + ' ' : ''}${cat.name}`;
      els.categoryTabs.appendChild(createTab(cat.id, label));
    });
  }

  // 渲染单网格（展开时所有卡片连续排列，避免跨网格断行留白）与平滑展开/收起动画
  function appendCategoryItems(section, cat, items) {
    const rawLimit = cat.collapseLimit;
    const limit = typeof rawLimit === 'number' ? rawLimit : DEFAULT_COLLAPSE_LIMIT;
    const shouldCollapse = !state.keyword && limit > 0 && items.length > limit;

    const grid = document.createElement('div');
    grid.className = 'main-category__grid';

    const isExpanded = Boolean(state.expandedCategories[cat.id]);
    const extraCards = [];

    items.forEach((item, idx) => {
      const card = createSiteCard(item);
      if (shouldCollapse && idx >= limit) {
        if (!isExpanded) {
          card.classList.add('main-content__item-hidden');
        }
        extraCards.push(card);
      }
      grid.appendChild(card);
    });

    section.appendChild(grid);
    if (!shouldCollapse) return;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'main-category__toggle';

    const labelSpan = document.createElement('span');
    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'main-category__toggle-arrow';
    arrowSpan.textContent = '▾';

    const syncButtonView = (expanded) => {
      labelSpan.textContent = expanded ? '收起' : `展开其余 ${extraCards.length} 个网站`;
      arrowSpan.classList.toggle('main-category__toggle-arrow-open', expanded);
      toggleBtn.setAttribute('aria-expanded', String(expanded));
    };

    syncButtonView(isExpanded);

    toggleBtn.appendChild(labelSpan);
    toggleBtn.appendChild(arrowSpan);

    let animating = false;
    toggleBtn.addEventListener('click', () => {
      if (animating) return;
      animating = true;

      const nextExpanded = !state.expandedCategories[cat.id];
      state.expandedCategories[cat.id] = nextExpanded;
      syncButtonView(nextExpanded);

      const startHeight = grid.getBoundingClientRect().height;
      let endHeight = startHeight;

      if (nextExpanded) {
        extraCards.forEach((card) => card.classList.remove('main-content__item-hidden'));
        endHeight = grid.scrollHeight;
      } else {
        extraCards.forEach((card) => card.classList.add('main-content__item-hidden'));
        endHeight = grid.scrollHeight;
        extraCards.forEach((card) => card.classList.remove('main-content__item-hidden'));
      }

      const finish = () => {
        if (!animating) return;
        animating = false;
        grid.removeEventListener('transitionend', onEnd);
        if (!nextExpanded) {
          extraCards.forEach((card) => card.classList.add('main-content__item-hidden'));
        }
        grid.style.maxHeight = '';
        grid.style.overflow = '';
      };

      const onEnd = (event) => {
        if (event.target === grid && event.propertyName === 'max-height') {
          finish();
        }
      };

      // 高度未变化时（如展开后仍在同一行），不会触发 transitionend，需直接收尾
      if (Math.abs(endHeight - startHeight) < 1) {
        finish();
        return;
      }

      grid.style.overflow = 'hidden';
      grid.style.maxHeight = `${startHeight}px`;
      grid.offsetHeight;
      grid.style.maxHeight = `${endHeight}px`;

      grid.addEventListener('transitionend', onEnd);
      setTimeout(finish, 420);
    });

    section.appendChild(toggleBtn);
  }

  // 渲染主区域的分类区块与网站卡片
  function render() {
    const categories = config.categories || [];
    renderTabs(categories);

    els.navContainer.innerHTML = '';
    let totalVisible = 0;

    categories
      .filter((cat) => state.activeCategory === 'all' || cat.id === state.activeCategory)
      .forEach((cat) => {
        const filteredItems = (cat.items || []).filter((item) => matchesKeyword(item, state.keyword));
        if (filteredItems.length === 0) return;

        totalVisible += filteredItems.length;

        const section = document.createElement('section');
        section.className = 'main-category';

        const header = document.createElement('div');
        header.className = 'main-category__header';

        const title = document.createElement('h2');
        title.className = 'main-category__title';
        title.textContent = `${cat.icon ? cat.icon + ' ' : ''}${cat.name}`;

        const count = document.createElement('span');
        count.className = 'main-category__count';
        count.textContent = `${filteredItems.length} 个网站`;

        header.appendChild(title);
        header.appendChild(count);
        section.appendChild(header);

        appendCategoryItems(section, cat, filteredItems);
        els.navContainer.appendChild(section);
      });

    els.emptyState.hidden = totalVisible > 0;
  }

  // 启动页脚建站运行正计时（默认：天 时:分:秒；满月/满年自动追加）
  function startUptimeClock() {
    const createdTimestamp = Date.parse(config.createdAt || '2026-12-04T22:30:00+08:00');
    const startDate = new Date(Number.isNaN(createdTimestamp) ? Date.now() : createdTimestamp);

    const update = () => {
      const now = new Date();
      if (now <= startDate) {
        els.uptimeClock.textContent = '0天 00:00:00';
        return;
      }

      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();
      let hours = now.getHours() - startDate.getHours();
      let minutes = now.getMinutes() - startDate.getMinutes();
      let seconds = now.getSeconds() - startDate.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes -= 1;
      }
      if (minutes < 0) {
        minutes += 60;
        hours -= 1;
      }
      if (hours < 0) {
        hours += 24;
        days -= 1;
      }
      if (days < 0) {
        const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += prevMonthDays;
        months -= 1;
      }
      if (months < 0) {
        months += 12;
        years -= 1;
      }

      const parts = [];
      if (years > 0) parts.push(`${years}年`);
      if (months > 0) parts.push(`${months}个月`);
      parts.push(`${days}天`);

      const hh = String(hours).padStart(2, '0');
      const mm = String(minutes).padStart(2, '0');
      const ss = String(seconds).padStart(2, '0');
      els.uptimeClock.textContent = `${parts.join(' ')} ${hh}:${mm}:${ss}`;
    };

    update();
    setInterval(update, 1000);
  }

  // 绑定搜索输入与 "/" 快捷键聚焦
  function bindEvents() {
    els.searchInput.addEventListener('input', (event) => {
      state.keyword = event.target.value.trim();
      render();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && document.activeElement !== els.searchInput) {
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          event.preventDefault();
          els.searchInput.focus();
        }
      }
    });

    // 视口跨过 991px 断点时，自动切换桌面/移动端列数配置
    mobileMediaQuery.addEventListener('change', () => {
      applyColumns(isMobile() ? state.mobileColumns : state.columns);
    });
  }

  function init() {
    if (config.title) {
      els.title.textContent = config.title;
    }
    if (config.subtitle) {
      els.subtitle.textContent = config.subtitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', config.subtitle);
      }
    }

    applyColumns(isMobile() ? state.mobileColumns : state.columns);
    bindEvents();
    render();
    startUptimeClock();
  }

  init();
})();
