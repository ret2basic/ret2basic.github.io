(() => {
  const form = document.getElementById('archive-filters');
  const search = document.getElementById('audit-search');
  const platform = document.getElementById('audit-platform');
  const year = document.getElementById('audit-year');
  const publicOnly = document.getElementById('public-only');
  const clear = document.getElementById('clear-filters');
  const copyView = document.getElementById('copy-view');
  const status = document.getElementById('result-count');
  const table = document.getElementById('audit-records');
  const empty = document.getElementById('no-results');

  const entries = Array.from(table.tBodies[0].rows, row => ({
    row,
    text: row.textContent.replace(/\s+/g, ' ').toLowerCase(),
    hasSource: Boolean(row.querySelector('.source-cell a'))
  }));

  function matchSelectOption(selectEl, rawValue) {
    if (!rawValue) return '';
    const target = rawValue.trim().toLowerCase();
    for (const opt of selectEl.options) {
      if (opt.value.toLowerCase() === target) return opt.value;
    }
    return '';
  }

  function hydrateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    search.value = params.get('q') || '';
    platform.value = matchSelectOption(platform, params.get('platform'));
    year.value = matchSelectOption(year, params.get('year'));
    const pub = params.get('public');
    publicOnly.checked = pub === '1' || pub === 'true';
  }

  function syncToUrl() {
    const params = new URLSearchParams();
    const q = search.value.trim();
    if (q) params.set('q', q);
    if (platform.value) params.set('platform', platform.value);
    if (year.value) params.set('year', year.value);
    if (publicOnly.checked) params.set('public', '1');
    const qs = params.toString();
    const nextUrl = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
    const currentUrl = window.location.pathname + window.location.search + window.location.hash;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }

  function updateResults(shouldSyncUrl = false) {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let matches = 0;

    for (const entry of entries) {
      const visible = (!platform.value || entry.row.dataset.platform === platform.value)
        && (!year.value || entry.row.dataset.year === year.value)
        && (!publicOnly.checked || entry.hasSource)
        && terms.every(term => entry.text.includes(term));
      entry.row.hidden = !visible;
      if (visible) {
        matches += 1;
      }
    }

    const hasActiveFilter = Boolean(terms.length || platform.value || year.value || publicOnly.checked);
    status.textContent = matches + (matches === 1 ? ' engagement' : ' engagements');
    clear.hidden = !hasActiveFilter;
    if (copyView) {
      copyView.hidden = !(hasActiveFilter && navigator.clipboard);
    }
    table.hidden = matches === 0;
    empty.hidden = matches !== 0;

    if (shouldSyncUrl) {
      syncToUrl();
    }
  }

  form.hidden = false;
  hydrateFromUrl();
  updateResults(false);

  form.addEventListener('input', () => updateResults(true));
  form.addEventListener('submit', event => event.preventDefault());
  clear.addEventListener('click', () => {
    form.reset();
    updateResults(true);
    search.focus();
  });
  if (copyView) {
    const defaultLabel = copyView.textContent;
    copyView.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href).then(() => {
        copyView.textContent = 'Link copied';
        setTimeout(() => { copyView.textContent = defaultLabel; }, 1600);
      });
    });
  }
  window.addEventListener('popstate', () => {
    hydrateFromUrl();
    updateResults(false);
  });
  window.addEventListener('pageshow', () => {
    hydrateFromUrl();
    updateResults(false);
  });
})();
