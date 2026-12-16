// Buscador que abre resultados en iFixit (es.ifixit.com) con el término escrito.
(function () {
  var form = document.getElementById('buscador-ifixit');
  var input = document.getElementById('termino');
  if (!form || !input) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var termino = input.value.trim();
    if (!termino) return;
    var url = 'https://es.ifixit.com/Search?query=' + encodeURIComponent(termino);
    window.open(url, '_blank', 'noopener');
  });
})();
