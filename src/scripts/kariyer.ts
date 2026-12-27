// FormSubmit, gönderimden sonra _next ile ?gonderildi=1 parametresine döner.
if (new URLSearchParams(window.location.search).has('gonderildi')) {
  document.getElementById('a-success')?.removeAttribute('hidden');
  document.getElementById('a-form')?.setAttribute('hidden', '');
  window.history.replaceState({}, '', window.location.pathname);
}
