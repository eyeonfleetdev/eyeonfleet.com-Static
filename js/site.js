document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-navigation');

  document.querySelectorAll('.site-nav a').forEach(function (link) {
    const linkUrl = new URL(link.getAttribute('href'), window.location.href);
    const currentPath = normalizePath(window.location.pathname);
    const linkPath = normalizePath(linkUrl.pathname);
    const isSolutionsSection = currentPath.includes('/solutions/') && linkPath.endsWith('/solutions/index.html');

    if (currentPath === linkPath || isSolutionsSection) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
});

function normalizePath(pathname) {
  const path = pathname.replace(/\\/g, '/').replace(/\/+$/, '');
  if (!path || path === '') return '/index.html';
  return path.endsWith('.html') ? path : `${path}/index.html`;
}
