// Navegación móvil
const navToggle = document.getElementById('nav-toggle');
const topMenuToggle = document.getElementById('top-menu-toggle');
const navMenu = document.getElementById('nav-menu');
const searchPanel = document.querySelector('.search-panel');
const serviceMenus = [...document.querySelectorAll('.nav-dropdown__details')];
const closeServiceMenus = except => {
  for (const menu of serviceMenus) {
    if (menu !== except) menu.open = false;
  }
};

const syncTopbarHeight = () => {
  if (!searchPanel) return;
  document.documentElement.style.setProperty('--search-panel-height', `${Math.round(searchPanel.getBoundingClientRect().height)}px`);
};

const setMenuExpanded = expanded => {
  if (navToggle) navToggle.setAttribute('aria-expanded', String(expanded));
  if (topMenuToggle) topMenuToggle.setAttribute('aria-expanded', String(expanded));
};

const toggleMenu = () => {
  if (!navMenu) return;
  const isOpen = navMenu.classList.toggle('open');
  closeServiceMenus();
  setMenuExpanded(isOpen);
};

const closeMenu = () => {
  if (!navMenu) return;
  navMenu.classList.remove('open');
  closeServiceMenus();
  setMenuExpanded(false);
};

if (navToggle) {
  navToggle.addEventListener('click', toggleMenu);
}

if (topMenuToggle) {
  topMenuToggle.addEventListener('click', toggleMenu);
}

// Collapse the open menu on navigation, outside click, or Escape.
navMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

const compactServiceMenu = document.querySelector('.nav-dropdown__details--compact');
compactServiceMenu?.addEventListener('toggle', () => {
  if (compactServiceMenu.open && navMenu?.classList.contains('open')) {
    navMenu.classList.remove('open');
    setMenuExpanded(false);
  }
  if (compactServiceMenu.open) closeServiceMenus(compactServiceMenu);
});

document.addEventListener('click', event => {
  if (!event.target.closest('.nav-dropdown__details')) closeServiceMenus();
  if (!event.target.closest('#nav-menu, #nav-toggle, #top-menu-toggle')) {
    navMenu?.classList.remove('open');
    setMenuExpanded(false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const details = serviceMenus.find(menu => menu.open);
  if (details) {
    details.open = false;
    details.querySelector('summary')?.focus();
  } else if (navMenu?.classList.contains('open')) {
    closeMenu();
    topMenuToggle?.focus();
  }
});

if (searchPanel && 'ResizeObserver' in window) {
  new ResizeObserver(syncTopbarHeight).observe(searchPanel);
}
window.addEventListener('resize', syncTopbarHeight);

// Apply the compact search bar and header shadow without hiding navigation.
const header = document.getElementById('header');
const body = document.body;

const updateScrollState = () => {
  const currentlyScrolled = body.classList.contains('is-scrolled');
  const scrolled = currentlyScrolled ? window.scrollY > 4 : window.scrollY > 80;
  if (scrolled !== currentlyScrolled) {
    body.classList.toggle('is-scrolled', scrolled);
    if (header) {
      header.classList.toggle('scrolled', scrolled);
    }
    syncTopbarHeight();
  }
};

window.addEventListener('scroll', updateScrollState, { passive: true });
syncTopbarHeight();
updateScrollState();

// Resaltar enlace activo según sección visible (CSS scroll-target-group nativo con fallback IntersectionObserver)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__menu .nav__link');
const supportsScrollTargetGroup =
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('scroll-target-group: auto');

if (supportsScrollTargetGroup) {
  const syncAriaCurrent = () => {
    const currentLink = document.querySelector('.nav__menu .nav__link:target-current');
    navLinks.forEach(link => {
      if (link === currentLink) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };
  syncAriaCurrent();
  document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
} else if (sections.length && navLinks.length) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetHash = `#${entry.target.id}`;
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (!href) return;
            let isActive = false;
            try {
              const linkHash = new URL(href, window.location.origin).hash;
              isActive = linkHash === targetHash;
            } catch {
              isActive = href === targetHash;
            }
            link.classList.toggle('active', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    },
    { rootMargin: '-40% 0px -40% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}

// Buscador global del panel superior
const searchInput = document.getElementById('site-search-input');
const searchResults = document.getElementById('site-search-results');

if (searchInput && searchResults) {
  const normalizeText = value =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

  const rawSearchIndex = JSON.parse(searchInput.dataset.searchIndex || '[]');
  const searchIndex = rawSearchIndex.map(item => {
    const fullText = [item.label, ...(item.keywords || [])].join(' ');
    return {
      ...item,
      normalized: normalizeText(fullText),
      normalizedLabel: normalizeText(item.label),
    };
  });

  let activeIndex = -1;
  let visibleResults = [];

  const hideResults = () => {
    searchResults.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    activeIndex = -1;
  };

  const showResults = () => {
    searchResults.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
  };

  const goToResult = result => {
    if (!result || !result.url) return;
    window.location.href = result.url;
  };

  const getMatches = query => {
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return [];

    return searchIndex
      .map(item => {
        const startsWith = item.normalizedLabel.startsWith(normalizedQuery);
        const includes = item.normalized.includes(normalizedQuery);
        if (!startsWith && !includes) return null;
        return {
          ...item,
          score: startsWith ? 0 : 1,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score || a.label.localeCompare(b.label, 'es'))
      .slice(0, 7);
  };

  const renderResults = matches => {
    visibleResults = matches;

    if (!matches.length) {
      searchResults.replaceChildren();
      hideResults();
      return;
    }

    const items = matches.map((match, index) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'search-panel__result';
      button.setAttribute('role', 'option');
      button.setAttribute('data-index', String(index));
      const labelSpan = document.createElement('span');
      labelSpan.textContent = match.label;
      const urlSmall = document.createElement('small');
      urlSmall.textContent = match.url.replace(/^\//, '/');
      button.append(labelSpan, urlSmall);
      button.addEventListener('click', () => goToResult(match));
      li.appendChild(button);
      return li;
    });

    searchResults.replaceChildren(...items);
    showResults();
  };

  const syncActiveItem = () => {
    const options = searchResults.querySelectorAll('.search-panel__result');
    options.forEach(option => option.classList.remove('is-active'));

    if (activeIndex < 0 || activeIndex >= options.length) return;
    options[activeIndex].classList.add('is-active');
    options[activeIndex].scrollIntoView({ block: 'nearest' });
  };

  searchInput.addEventListener('input', () => {
    activeIndex = -1;
    renderResults(getMatches(searchInput.value));
  });

  searchInput.addEventListener('focus', () => {
    if (searchInput.value.trim()) {
      renderResults(getMatches(searchInput.value));
    }
  });

  searchInput.addEventListener('keydown', event => {
    if (searchResults.hidden && event.key !== 'Enter') return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!visibleResults.length) return;
      activeIndex = (activeIndex + 1) % visibleResults.length;
      syncActiveItem();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!visibleResults.length) return;
      activeIndex = activeIndex <= 0 ? visibleResults.length - 1 : activeIndex - 1;
      syncActiveItem();
      return;
    }

    if (event.key === 'Escape') {
      hideResults();
      return;
    }

    if (event.key === 'Enter') {
      const matches = getMatches(searchInput.value);
      if (!matches.length) return;
      event.preventDefault();
      const selected = activeIndex >= 0 ? visibleResults[activeIndex] : matches[0];
      goToResult(selected);
    }
  });

  document.addEventListener('click', event => {
    const clickedInsideSearch = event.target.closest('.search-panel__search');
    if (!clickedInsideSearch) {
      hideResults();
    }
  });

  // Soportar parámetro ?q= declarado en WebSite SearchAction JSON-LD
  const initialQuery = new URLSearchParams(window.location.search).get('q');
  if (initialQuery && initialQuery.trim()) {
    searchInput.value = initialQuery.trim();
    renderResults(getMatches(searchInput.value));
  }
}

