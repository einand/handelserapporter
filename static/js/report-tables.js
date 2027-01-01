(() => {
  const tables = document.querySelectorAll('.prose table');
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
    for (const entry of entries) entry.target.updateTableOverflow?.();
  }) : null;
  for (const table of tables) {
    const header = table.tHead?.rows[0];
    const headings = header ? Array.from(header.cells) : [];
    const count = headings.length || table.rows[0]?.cells.length || 2;
    const wide = count >= 5 && headings.length === count &&
      Array.from(table.tBodies).every(body => Array.from(body.rows).every(row =>
        row.cells.length === count && Array.from(row.cells).every(cell => cell.colSpan === 1 && cell.rowSpan === 1)));
    table.dataset.columns = String(count);
    table.style.setProperty('--table-columns', count);
    if (wide) {
      table.classList.add('wide-table');
      table.setAttribute('role','table');
      table.tHead.setAttribute('role','rowgroup');
      header.setAttribute('role','row');
      headings.forEach(cell => {cell.setAttribute('role','columnheader');cell.scope='col';});
      for (const body of table.tBodies) {
        body.setAttribute('role','rowgroup');
        for (const row of body.rows) {
          row.setAttribute('role','row');
          Array.from(row.cells).forEach((cell, index) => {
            cell.setAttribute('role','cell');
            const label = document.createElement('span');
            label.className = 'table-label';
            label.setAttribute('aria-hidden','true');
            label.textContent = headings[index].textContent.trim();
            const value = document.createElement('div');
            value.className = 'table-value';
            while (cell.firstChild) value.append(cell.firstChild);
            cell.append(label,value);
          });
        }
      }
    }
    const previous = table.previousElementSibling;
    const wrapper = table.parentElement.id === 'organisationstabell'
      ? table.parentElement : document.createElement('div');
    if (wrapper !== table.parentElement) {
      table.before(wrapper);
      wrapper.append(table);
    }
    wrapper.classList.add('table-scroll');
    const hint = document.createElement('div');
    hint.className = 'table-hint';
    hint.textContent = 'Svep eller rulla i sidled för att se fler kolumner ↔';
    hint.hidden = true;
    wrapper.before(hint);
    const title = table.caption?.textContent.trim() ||
      (previous?.matches('h2,h3,h4') ? previous.textContent.trim() : headings[0]?.textContent.trim()) || 'rapport';
    const update = () => {
      const overflows = wrapper.scrollWidth > wrapper.clientWidth + 2;
      hint.hidden = !overflows;
      if (overflows) {
        wrapper.tabIndex = 0;
        wrapper.setAttribute('role','region');
        wrapper.setAttribute('aria-label','Rullningsbar tabell: ' + title);
      } else {
        wrapper.removeAttribute('tabindex');
        wrapper.removeAttribute('role');
        wrapper.removeAttribute('aria-label');
      }
    };
    wrapper.updateTableOverflow = update;
    if (resize) resize.observe(wrapper);
    window.addEventListener('resize',update,{passive:true});
    document.fonts?.ready.then(update);
    update();
  }
})();
