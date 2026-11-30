// Botão "Copiar chave Pix"
(function () {
  var botao = document.getElementById('copiar');
  var chave = document.getElementById('chave-pix').dataset.chave;
  var texto = document.getElementById('texto-copiar');
  var iconeCopiar = document.getElementById('icone-copiar');
  var iconeCopiado = document.getElementById('icone-copiado');
  var erro = document.getElementById('erro-copiar');
  var timer;

  function mostrar(status) {
    var copiado = status === 'copiado';
    texto.textContent = copiado ? 'Chave copiada' : 'Copiar chave Pix';
    iconeCopiar.hidden = copiado;
    iconeCopiado.hidden = !copiado;
    erro.hidden = status !== 'falhou';
  }

  function concluir(status) {
    mostrar(status);
    clearTimeout(timer);
    timer = setTimeout(function () { mostrar('normal'); }, 3000);
  }

  botao.addEventListener('click', function () {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(chave).then(
          function () { concluir('copiado'); },
          function () { concluir('falhou'); }
        );
      } else {
        concluir('falhou');
      }
    } catch (e) {
      concluir('falhou');
    }
  });
})();
