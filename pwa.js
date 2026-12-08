if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredInstall = e;
  const b = document.getElementById('installBtn'); b.style.display = 'block';
  b.onclick = async () => { b.style.display = 'none'; deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; };
});
window.addEventListener('appinstalled', () => { document.getElementById('installBtn').style.display = 'none'; });
