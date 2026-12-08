(function () {
  var b = document.querySelector('.burger'), n = document.getElementById('nav');
  if (b && n) {
    function setOpen(o) {
      n.classList.toggle('open', o);
      b.setAttribute('aria-expanded', String(o));
      b.innerHTML = o ? '&#10005;' : '&#9776;';
    }
    b.addEventListener('click', function () { setOpen(!n.classList.contains('open')); });
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  var f = document.getElementById('dispatch');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(f), m = document.getElementById('msg');
      if (!d.get('name').trim() || !d.get('phone').trim()) {
        m.textContent = 'Please add your name and phone number.';
        return;
      }
      var t = 'Hi Drain Soldiers, I need help.\n' +
        'Name: ' + d.get('name') + '\n' +
        'Phone: ' + d.get('phone') + '\n' +
        'Service: ' + d.get('service') + '\n' +
        'Area: ' + (d.get('area') || '-') + '\n' +
        'Problem: ' + (d.get('details') || '-');
      m.textContent = 'Opening WhatsApp to send your request\u2026';
      window.open('https://wa.me/27736009973?text=' + encodeURIComponent(t), '_blank', 'noopener');
    });
  }
})();
