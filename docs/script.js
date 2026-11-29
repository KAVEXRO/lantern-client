(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }));
  }
  document.querySelectorAll('#year').forEach(el => { el.textContent = new Date().getFullYear(); });
  const repo = window.LANTERN_SITE?.repository;
  if (repo && /^https:\/\/github\.com\//.test(repo)) {
    document.querySelectorAll('.repo-link').forEach(link => { link.href = repo; link.hidden = false; });
  }
  const issues = window.LANTERN_SITE?.issues;
  if (issues && /^https:\/\/github\.com\//.test(issues)) {
    document.querySelectorAll('.issues-link').forEach(link => { link.href = issues; link.hidden = false; });
  }
  const releases = window.LANTERN_SITE?.releases;
  if (releases && /^https:\/\/github\.com\//.test(releases)) {
    document.querySelectorAll('.release-link').forEach(link => { link.href = releases; link.hidden = false; });
  }
})();
