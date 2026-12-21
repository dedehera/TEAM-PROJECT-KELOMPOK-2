document.addEventListener('DOMContentLoaded', function () {
  var MATA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var MATA_CORET = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.9 10.9 0 0 1 12 19C5 19 1 12 1 12a18.5 18.5 0 0 1 5.1-5.9M9.9 5.1A10.9 10.9 0 0 1 12 5c7 0 11 7 11 7a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22"/><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2"/></svg>';

  document.querySelectorAll('input[type="password"]').forEach(function (input) {
    var induk = input.parentNode;

    // Kalau belum ada pembungkus relatif (halaman pengaturan), buat satu
    if (!induk.classList.contains('input-ikon')) {
      var pembungkus = document.createElement('div');
      pembungkus.className = 'kolom-password';
      induk.insertBefore(pembungkus, input);
      pembungkus.appendChild(input);
      induk = pembungkus;
    }

    var tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'btn-mata';
    tombol.setAttribute('aria-label', 'Lihat password');
    tombol.innerHTML = MATA;
    induk.appendChild(tombol);

    tombol.addEventListener('click', function () {
      var tampil = input.type === 'password';
      input.type = tampil ? 'text' : 'password';
      tombol.innerHTML = tampil ? MATA_CORET : MATA;
    });
  });
});