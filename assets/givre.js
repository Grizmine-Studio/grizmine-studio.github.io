document.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch' || !(event.target instanceof Element)) return;

  const target = event.target.closest('.button, .card a, .link-list a');
  if (!target) return;

  const frame = target.getBoundingClientRect();
  target.style.setProperty('--frost-x', (event.clientX - frame.left) + 'px');
  target.style.setProperty('--frost-y', (event.clientY - frame.top) + 'px');
}, { passive: true });
