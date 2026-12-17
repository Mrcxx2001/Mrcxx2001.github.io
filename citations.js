document.querySelectorAll('[data-copy]').forEach(button => {
  let timer;
  button.addEventListener('click', async () => {
    const label = button.querySelector('span');
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      label.textContent = 'Copied';
    } catch {
      const field = document.createElement('textarea');
      field.value = button.dataset.copy;
      field.style.cssText = 'position:fixed;left:-100vw;top:0';
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      button.focus({preventScroll:true});
      if (copied) label.textContent = 'Copied';
      else window.prompt('Copy this citation', button.dataset.copy);
    }
    timer = setTimeout(() => {label.textContent = 'Copy citation';}, 2000);
  });
});
