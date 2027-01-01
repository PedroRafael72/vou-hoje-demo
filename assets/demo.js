// O que os botões fazem na demonstração, que não tem servidor: cada ação leva à tela
// que ela abriria no site, ou avisa que ali só funciona no site de verdade.
(() => {
  const { pessoa, volta, tela } = document.body.dataset;

  let relogio;
  function avisar(texto) {
    let caixa = document.querySelector(".demo-aviso");
    if (!caixa) {
      caixa = document.createElement("div");
      caixa.className = "demo-aviso";
      caixa.setAttribute("role", "status");
      document.body.append(caixa);
    }
    caixa.textContent = texto;
    caixa.dataset.aberto = "1";
    clearTimeout(relogio);
    relogio = setTimeout(() => delete caixa.dataset.aberto, 4200);
  }

  function escolherConta() {
    let janela = document.querySelector("dialog.demo-escolha");
    if (!janela) {
      janela = document.createElement("dialog");
      janela.className = "demo-escolha";
      janela.innerHTML =
        "<h2>Com quem você quer entrar?</h2><p>Na demonstração não há cadastro nem senha. Escolha um dos lados para ver o site por dentro.</p>" +
        `<a href="${volta}trabalha/vagas.html">Camila, que quer um bico</a>` +
        `<a href="${volta}contrata/painel.html">Marta, que precisa de gente</a>` +
        '<form method="dialog"><button>Voltar</button></form>';
      document.body.append(janela);
    }
    janela.showModal();
  }

  const AVISOS = {
    whatsapp: "Aqui abriria a conversa no WhatsApp.",
    email: "Aqui abriria o seu e-mail.",
    site: "Este link sai do site. Na demonstração ele fica desligado.",
    versoes: "As versões anteriores não entraram na demonstração.",
    tela: "Esta tela não entrou na demonstração. No site ela funciona.",
    filtro: "Esta combinação não entrou na demonstração. No site ela funciona.",
  };

  document.addEventListener(
    "submit",
    (evento) => {
      const form = evento.target;
      if (form.closest(".demo-escolha")) return;
      evento.preventDefault();
      const acao = form.dataset.demo || "";
      const termo = form.querySelector("input[name=termo]");
      if (termo && !termo.checked) avisar("Marque a caixa para aceitar o termo deste bico.");
      else if (/Pegar vaga$/.test(acao)) location.href = `vagas-${tela.split("/")[2]}-peguei.html`;
      else if (acao === "Desistir da vaga") location.href = `vagas-${tela.split("/")[2]}.html`;
      else if (/Publicar o bico$/.test(acao)) location.href = "painel-depois-de-divulgar.html";
      else if (acao === "Sair da conta") location.href = `${volta}index.html`;
      else if (acao === "Entrar" || /^Criar/.test(acao)) escolherConta();
      else if (/^Buscar/.test(acao)) avisar("A busca escrita só funciona no site. Na demonstração, use os filtros.");
      else avisar("Na demonstração nada é gravado. No site este botão funciona.");
    },
    true,
  );

  document.addEventListener("click", (evento) => {
    const link = evento.target.closest("a[data-fora]");
    if (link) {
      evento.preventDefault();
      avisar(AVISOS[link.dataset.fora]);
      return;
    }
    const botao = evento.target.closest("button");
    if (botao?.innerText.trim() === "Imprimir ou salvar") {
      window.print();
      return;
    }
    if (botao && !botao.closest(".demo-escolha") && (botao.type === "button" || !botao.form)) {
      avisar("Na demonstração este botão fica desligado. No site ele funciona.");
    }
  });

  // A escolha da cidade, no site, troca a lista na hora.
  document.addEventListener("change", (evento) => {
    if (evento.target.matches("select") && /^\/vagas(\?|$)/.test(tela)) {
      avisar("A troca de cidade só funciona no site.");
    }
  });

  if (pessoa === "contrata" && tela === "/painel/novo") {
    avisar("O anúncio já veio preenchido. Marque a caixa do termo, no fim, e publique.");
  }
})();
