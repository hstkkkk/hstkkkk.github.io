(() => {
  const filters = document.querySelector('.photo-filters');
  const count = document.querySelector('.photo-heading sup');
  const photos = document.querySelectorAll('.photo-grid a');

  filters.hidden = false;
  filters.addEventListener('click', event => {
    const chosen = event.target.closest('button');
    if (!chosen) return;
    const category = chosen.textContent;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === chosen));
    }
    let visible = 0;
    for (const photo of photos) {
      photo.hidden = category !== 'All' && photo.dataset.category !== category;
      // Fancybox groups all elements with the attribute, even when hidden.
      if (photo.hidden) {
        photo.removeAttribute('data-fancybox');
      } else {
        photo.dataset.fancybox = 'photos';
        visible++;
      }
    }
    count.textContent = visible;
  });
})();
