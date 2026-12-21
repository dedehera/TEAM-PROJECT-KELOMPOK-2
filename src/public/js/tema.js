(function () {
  var t = 'light';
  try { t = localStorage.getItem('tema') || 'light'; } catch (e) {}
  document.documentElement.setAttribute('data-tema', t);
})();

function tandaiTema() {
  var sekarang = document.documentElement.getAttribute('data-tema');
  document.querySelectorAll('[data-tema-pilih]').forEach(function (b) {
    b.classList.toggle('aktif', b.dataset.temaPilih === sekarang);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-tema-pilih]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('tema', b.dataset.temaPilih); } catch (e) {}
      document.documentElement.setAttribute('data-tema', b.dataset.temaPilih);
      tandaiTema();
    });
  });
  tandaiTema();
});