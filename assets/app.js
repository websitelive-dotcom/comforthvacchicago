document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const wrap = document.querySelector('[data-nav-wrap]');
  if (toggle && wrap) {
    toggle.addEventListener('click', () => {
      wrap.classList.toggle('open');
    });
  }
});
