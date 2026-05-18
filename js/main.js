document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.about-section');

  function openSection(id) {
    sections.forEach(s => s.classList.remove('about-section--active'));
    const target = document.getElementById(id);
    if (target) {
      target.classList.add('about-section--active');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function closeAll() {
    sections.forEach(s => s.classList.remove('about-section--active'));
  }

  document.querySelectorAll('[data-section]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      openSection(link.dataset.section);
    });
  });

  document.querySelectorAll('.close-section').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      closeAll();
    });
  });

  const params = new URLSearchParams(window.location.search);
  const section = params.get('s');
  if (section) openSection(section);
});
