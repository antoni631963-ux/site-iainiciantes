/* Assistente do Léo — IA Iniciantes
   Respostas prontas (sem IA). Para mudar um texto, edite a lista PERGUNTAS abaixo. */
(function () {
  if (window.__leoBot) return; window.__leoBot = true;

  var EMAIL = 'contatoiainiciantes@gmail.com';
  var FOTO = 'data:image/jpeg;base64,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';

  function irPara(plano) {
    if (typeof window.openModal === 'function') { fechar(); window.openModal(plano); }
    else { window.location.href = './#planos'; }
  }

  var PERGUNTAS = [
    { p: 'O que é o IA Iniciantes?',
      r: 'É um curso de inteligência artificial para quem está começando, todo em português e sem palavras difíceis. São 8 módulos práticos, e os módulos 1 e 2 (14 aulas) são grátis.' },
    { p: 'Preciso entender de tecnologia?',
      r: 'Não! Se você sabe usar o celular, consegue fazer o curso. Tudo é explicado do zero, com um exercício prático em cada aula.' },
    { p: 'Como começo de graça?',
      r: 'Toque no botão abaixo, coloque seu nome e e-mail, e as aulas gratuitas abrem na hora.',
      botao: { t: 'Criar conta grátis', acao: function () { irPara('free'); } } },
    { p: 'Quanto custa o Premium?',
      r: 'R$ 97 à vista ou 12x de R$ 10,03 no cartão. É pagamento único: sem mensalidade e sem cobrança automática. Também aceita Pix e boleto. O Premium libera os 8 módulos e o certificado.',
      botao: { t: 'Quero o Premium', acao: function () { irPara('premium'); } } },
    { p: 'Tem garantia?',
      r: 'Sim. Você tem 7 dias de garantia a partir da compra. Se não gostar, peça o reembolso pela Kiwify ou pelo e-mail ' + EMAIL + ' e devolvemos o valor pago.' },
    { p: 'Como recebo o acesso?',
      r: 'Depois do pagamento, o acesso chega no e-mail usado na compra. Se não aparecer em alguns minutos, olhe a caixa de spam ou escreva para ' + EMAIL + '.' },
    { p: 'Tem certificado?',
      r: 'Sim, e já está incluso no Premium, sem custo extra. Ao terminar os 8 módulos, é só pedir pelo e-mail ' + EMAIL + '. É um certificado de conclusão do curso, não um diploma.' },
    { p: 'Falar com o Antonio',
      r: 'Claro! Mande sua dúvida por e-mail que o Antonio responde pessoalmente.',
      botao: { t: 'Enviar e-mail', link: 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Dúvida sobre o IA Iniciantes') } }
  ];

  var css = '' +
    '#leo-btn{position:fixed;right:16px;bottom:20px;z-index:340;width:64px;height:64px;border-radius:50%;border:3px solid var(--neon,#00ffaa);padding:0;cursor:pointer;background:#0d1220;box-shadow:0 6px 20px rgba(0,0,0,.45);overflow:hidden;transition:bottom .25s ease}' +
    '#leo-btn img{width:100%;height:100%;object-fit:cover;display:block}' +
    '#leo-bolha{position:fixed;right:88px;bottom:34px;z-index:340;background:#f8fafc;color:#0d1220;font-weight:600;font-size:14px;line-height:1.3;font-family:inherit;padding:8px 12px;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.3);transition:bottom .25s ease}' +
    '#leo-painel{position:fixed;right:12px;bottom:96px;z-index:360;width:min(360px,calc(100vw - 24px));max-height:min(72vh,560px);display:none;flex-direction:column;background:var(--bg2,#0d1220);color:var(--text,#e2e8f0);border:1px solid var(--border,rgba(99,255,180,.18));border-radius:18px;box-shadow:0 14px 40px rgba(0,0,0,.5);overflow:hidden;font-family:inherit}' +
    '#leo-painel.aberto{display:flex}' +
    '.leo-topo{display:flex;align-items:center;gap:10px;padding:14px 14px 12px;border-bottom:1px solid var(--border,rgba(99,255,180,.18))}' +
    '.leo-topo img{width:42px;height:42px;border-radius:50%;border:2px solid var(--neon,#00ffaa)}' +
    '.leo-topo b{display:block;font-size:16px;color:#f8fafc}' +
    '.leo-topo small{font-size:12px;color:#94a3b8}' +
    '.leo-x{margin-left:auto;background:none;border:none;color:#94a3b8;font-size:22px;cursor:pointer;line-height:1;padding:4px 6px}' +
    '.leo-corpo{padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:10px}' +
    '.leo-msg{background:rgba(0,255,170,.08);border:1px solid var(--border,rgba(99,255,180,.18));border-radius:14px;padding:12px 14px;font-size:15.5px;line-height:1.55}' +
    '.leo-eu{align-self:flex-end;background:var(--neon,#00ffaa);color:#0d1220;border-radius:14px;padding:9px 13px;font-size:15px;font-weight:600;max-width:85%}' +
    '.leo-opcoes{display:flex;flex-direction:column;gap:8px}' +
    '.leo-op{text-align:left;background:transparent;color:#f8fafc;border:1.5px solid var(--border,rgba(99,255,180,.25));border-radius:12px;padding:11px 13px;font-size:15px;font-family:inherit;cursor:pointer}' +
    '.leo-op:hover,.leo-op:focus-visible{border-color:var(--neon,#00ffaa);color:var(--neon,#00ffaa);outline:none}' +
    '.leo-acao{display:block;text-align:center;background:var(--neon,#00ffaa);color:#0d1220;border:none;border-radius:12px;padding:12px;font-size:15.5px;font-weight:700;font-family:inherit;cursor:pointer;text-decoration:none}' +
    '.leo-voltar{background:none;border:none;color:#94a3b8;font-size:14px;font-family:inherit;cursor:pointer;text-decoration:underline;padding:4px 0;align-self:flex-start}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.id = 'leo-btn'; btn.type = 'button';
  btn.setAttribute('aria-label', 'Abrir o assistente do Léo');
  btn.innerHTML = '<img src="' + FOTO + '" alt="">';

  var bolha = document.createElement('div');
  bolha.id = 'leo-bolha'; bolha.textContent = 'Posso ajudar? 👋';

  var painel = document.createElement('div');
  painel.id = 'leo-painel';
  painel.setAttribute('role', 'dialog');
  painel.setAttribute('aria-label', 'Assistente do Léo');
  painel.innerHTML =
    '<div class="leo-topo"><img src="' + FOTO + '" alt=""><div><b>Léo</b><small>Assistente do IA Iniciantes</small></div>' +
    '<button class="leo-x" type="button" aria-label="Fechar">✕</button></div>' +
    '<div class="leo-corpo"></div>';

  document.body.appendChild(painel);
  document.body.appendChild(bolha);
  document.body.appendChild(btn);

  var corpo = painel.querySelector('.leo-corpo');

  function inicio() {
    corpo.innerHTML = '';
    var m = document.createElement('div'); m.className = 'leo-msg';
    m.textContent = 'Oi! Eu sou o Léo. 😊 Toque na sua dúvida:';
    corpo.appendChild(m);
    var ops = document.createElement('div'); ops.className = 'leo-opcoes';
    PERGUNTAS.forEach(function (q, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'leo-op'; b.textContent = q.p;
      b.addEventListener('click', function () { responder(i); });
      ops.appendChild(b);
    });
    corpo.appendChild(ops);
    corpo.scrollTop = 0;
  }

  function responder(i) {
    var q = PERGUNTAS[i];
    corpo.innerHTML = '';
    var eu = document.createElement('div'); eu.className = 'leo-eu'; eu.textContent = q.p; corpo.appendChild(eu);
    var m = document.createElement('div'); m.className = 'leo-msg'; m.textContent = q.r; corpo.appendChild(m);
    if (q.botao) {
      var a;
      if (q.botao.link) { a = document.createElement('a'); a.href = q.botao.link; }
      else { a = document.createElement('button'); a.type = 'button'; a.addEventListener('click', q.botao.acao); }
      a.className = 'leo-acao'; a.textContent = q.botao.t; corpo.appendChild(a);
    }
    var v = document.createElement('button'); v.type = 'button'; v.className = 'leo-voltar';
    v.textContent = '← Ver outras dúvidas'; v.addEventListener('click', inicio); corpo.appendChild(v);
    corpo.scrollTop = 0;
  }

  function abrir() { inicio(); painel.classList.add('aberto'); bolha.style.display = 'none'; var p = painel.querySelector('.leo-op'); if (p) p.focus(); }
  function fechar() { painel.classList.remove('aberto'); btn.focus(); }

  btn.addEventListener('click', function () { painel.classList.contains('aberto') ? fechar() : abrir(); });
  painel.querySelector('.leo-x').addEventListener('click', fechar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && painel.classList.contains('aberto')) fechar(); });

  // A bolha "Posso ajudar?" some sozinha depois de alguns segundos
  setTimeout(function () { bolha.style.display = 'none'; }, 9000);

  // Sobe o botão enquanto o aviso de cookies estiver na tela, para não ficar por cima dele
  function ajustar() {
    var ck = document.querySelector('.cookie-bar.show');
    var extra = ck ? ck.offsetHeight + 16 : 0;
    btn.style.bottom = (20 + extra) + 'px';
    bolha.style.bottom = (34 + extra) + 'px';
    painel.style.bottom = (96 + extra) + 'px';
    painel.style.maxHeight = Math.min(560, window.innerHeight - (96 + extra) - 70) + 'px';
  }
  ajustar(); setInterval(ajustar, 800);
})();
