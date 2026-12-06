(() => {
  const form = document.getElementById('archive-filters');
  const search = document.getElementById('audit-search');
  const platform = document.getElementById('audit-platform');
  const year = document.getElementById('audit-year');
  const publicOnly = document.getElementById('public-only');
  const clear = document.getElementById('clear-filters');
  const status = document.getElementById('result-count');
  const table = document.getElementById('audit-records');
  const empty = document.getElementById('no-results');

  const entries = Array.from(table.tBodies[0].rows, row => ({
    row,
    text: row.querySelector('.project-cell').textContent.toLowerCase(),
    hasSource: Boolean(row.querySelector('.source-cell a'))
  }));

  function updateResults() {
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

    status.textContent = matches + (matches === 1 ? ' engagement' : ' engagements');
    clear.hidden = !(terms.length || platform.value || year.value || publicOnly.checked);
    table.hidden = matches === 0;
    empty.hidden = matches !== 0;
  }

  form.hidden = false;
  form.addEventListener('input', updateResults);
  form.addEventListener('submit', event => event.preventDefault());
  clear.addEventListener('click', () => {
    form.reset();
    updateResults();
    search.focus();
  });
  window.addEventListener('pageshow', updateResults);
  updateResults();
})();
