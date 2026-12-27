// FormSubmit, gönderimden sonra _next ile ?gonderildi=1 parametresine döner.
if (new URLSearchParams(window.location.search).has('gonderildi')) {
  document.getElementById('c-success')?.removeAttribute('hidden');
  document.getElementById('c-form')?.setAttribute('hidden', '');
  window.history.replaceState({}, '', window.location.pathname);
}
