(() => {
  const tabs = [...document.querySelectorAll('[data-sample]')];
  const panels = [...document.querySelectorAll('.concept-gallery [role="tabpanel"]')];
  let current = 0;
  function show(index, focus = false) {
    current = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const active = i === current;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    document.querySelector('#sample-count').textContent = `${String(current + 1).padStart(2, '0')} / 04`;
    if (focus) tabs[current].focus({ preventScroll: true });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', event => {
      const target = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (target !== undefined) { event.preventDefault(); show(target, true); }
    });
  });
  document.querySelector('#sample-prev').addEventListener('click', () => show(current - 1));
  document.querySelector('#sample-next').addEventListener('click', () => show(current + 1));
  const dialog = document.querySelector('#sample-dialog');
  const enlarged = dialog.querySelector('img');
  document.querySelectorAll('.sample-expand').forEach((button, index) => {
    button.addEventListener('click', () => {
      const image = panels[index].querySelector('figure img');
      enlarged.src = image.currentSrc || image.src;
      enlarged.alt = image.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('.sample-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
})();
