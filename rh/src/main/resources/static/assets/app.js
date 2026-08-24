var NOMES_DOS_STATUS = {
    EM_ANALISE: "Em análise",
    APROVADO: "Aprovado",
    REPROVADO: "Reprovado",
    CONTRATADO: "Contratado"
};

var STATUS_DE_CANDIDATO = ["EM_ANALISE", "APROVADO", "REPROVADO"];

var telaAtual = "funcionarios";
var listaDaApi = [];
var filtroDeStatus = "TODOS";
var textoDaBusca = "";
var carregando = true;
var apiFalhou = false;
var idEmEdicao = null;
var fotoDoFormulario = null;

function pegar(id) {
    return document.getElementById(id);
}

var grade = pegar("grade");
var painelDeMetricas = pegar("metricas");
var avisoDeErro = pegar("aviso");
var contador = pegar("contador");
var formulario = pegar("formulario");
var modal = pegar("modal");
var caixaDeStatus = pegar("segmentos-status");
var campoDeFoto = pegar("foto");
var previaDaFoto = pegar("foto-previa");
var iconeDaFoto = pegar("foto-vazio");
var botaoRemoverFoto = pegar("remover-foto");
var areaDaFoto = pegar("foto-alvo");
var botaoSalvar = pegar("salvar");
var erroDoFormulario = pegar("erro-form");

var ICONES = {
    email: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    telefone: '<svg viewBox="0 0 24 24"><path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg>',
    local: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    lupa: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    lapis: '<svg viewBox="0 0 24 24"><path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
    lixo: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
    relogio: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 13l4 4 10-10"/></svg>',
    xis: '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    cracha: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M9 4h6v3H9zM8 15h8"/></svg>',
    pessoas: '<svg viewBox="0 0 24 24"><path d="M15 19v-1a3.5 3.5 0 0 0-3.5-3.5h-4A3.5 3.5 0 0 0 4 18v1"/><circle cx="9.5" cy="8" r="3"/><path d="M17 19v-1a3.5 3.5 0 0 0-2-3.2"/></svg>',
    dinheiro: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/></svg>',
    predio: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 20v-4h4v4"/></svg>'
};

var ICONE_DO_STATUS = {
    EM_ANALISE: ICONES.relogio,
    APROVADO: ICONES.check,
    REPROVADO: ICONES.xis,
    CONTRATADO: ICONES.cracha
};

var CLASSE_DO_STATUS = {
    EM_ANALISE: "analise",
    APROVADO: "aprovado",
    REPROVADO: "reprovado",
    CONTRATADO: "contratado"
};

function limparTexto(valor) {
    if (valor === null || valor === undefined) {
        return "";
    }

    return String(valor)
        .split("&").join("&amp;")
        .split("<").join("&lt;")
        .split(">").join("&gt;")
        .split('"').join("&quot;");
}

function formatarSalario(valor) {
    if (typeof valor !== "number") {
        return "—";
    }

    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

function formatarTelefone(valor) {
    if (!valor) {
        return "—";
    }

    var numeros = String(valor).replace(/\D/g, "");

    if (numeros.length === 11) {
        return "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, 7) + "-" + numeros.slice(7);
    }

    if (numeros.length === 10) {
        return "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, 6) + "-" + numeros.slice(6);
    }

    return valor;
}

function pegarIniciais(nome) {
    if (!nome) {
        return "?";
    }

    var partes = nome.trim().split(" ");
    var iniciais = partes[0].charAt(0);

    if (partes.length > 1) {
        iniciais = iniciais + partes[partes.length - 1].charAt(0);
    }

    return iniciais.toUpperCase();
}

function lerFotosSalvas() {
    var guardado = localStorage.getItem("rh-fotos");

    if (!guardado) {
        return {};
    }

    try {
        return JSON.parse(guardado);
    } catch (erro) {
        return {};
    }
}

function pegarFoto(id) {
    var fotos = lerFotosSalvas();
    return fotos[id] || null;
}

function guardarFoto(id, imagem) {
    var fotos = lerFotosSalvas();

    if (imagem) {
        fotos[id] = imagem;
    } else {
        delete fotos[id];
    }

    localStorage.setItem("rh-fotos", JSON.stringify(fotos));
}

function mostrarAviso(mensagem, tipo) {
    var aviso = document.createElement("div");
    aviso.className = "toast " + (tipo || "");
    aviso.textContent = mensagem;
    pegar("toasts").appendChild(aviso);

    setTimeout(function () {
        aviso.classList.add("sai");
        setTimeout(function () {
            aviso.remove();
        }, 260);
    }, 3400);
}

function mostrarConexao(situacao, texto) {
    pegar("conexao").className = "conexao " + situacao;
    pegar("conexao-texto").textContent = texto;
    pegar("conexao-url").textContent = API_URL;
}

function ehCandidato(funcionario) {
    return STATUS_DE_CANDIDATO.indexOf(funcionario.status) !== -1;
}

function pegarListaDaTela(tela) {
    var resultado = [];

    for (var i = 0; i < listaDaApi.length; i++) {
        var funcionario = listaDaApi[i];

        if (tela === "funcionarios" && funcionario.status === "CONTRATADO") {
            resultado.push(funcionario);
        }

        if (tela === "candidatos" && ehCandidato(funcionario)) {
            resultado.push(funcionario);
        }
    }

    return resultado;
}

function contarStatus(status) {
    var total = 0;

    for (var i = 0; i < listaDaApi.length; i++) {
        if (listaDaApi[i].status === status) {
            total = total + 1;
        }
    }

    return total;
}

function aplicarFiltros() {
    var lista = pegarListaDaTela(telaAtual);
    var termo = textoDaBusca.trim().toLowerCase();
    var resultado = [];

    for (var i = 0; i < lista.length; i++) {
        var f = lista[i];
        var passaNoStatus = filtroDeStatus === "TODOS" || f.status === filtroDeStatus;
        var textoDoCartao = [f.nome, f.cargo, f.cidade, f.departamento, f.email].join(" ").toLowerCase();
        var passaNaBusca = termo === "" || textoDoCartao.indexOf(termo) !== -1;

        if (passaNoStatus && passaNaBusca) {
            resultado.push(f);
        }
    }

    return resultado;
}

function montarMenuLateral() {
    var abas = document.querySelectorAll("[data-tela]");

    for (var i = 0; i < abas.length; i++) {
        if (abas[i].getAttribute("data-tela") === telaAtual) {
            abas[i].classList.add("ativo");
        } else {
            abas[i].classList.remove("ativo");
        }
    }

    pegar("selo-funcionarios").textContent = pegarListaDaTela("funcionarios").length;
    pegar("selo-candidatos").textContent = pegarListaDaTela("candidatos").length;
}

function montarMetricaSimples(classe, icone, valor, rotulo) {
    return '<div class="metrica metrica-' + classe + '" style="cursor:default">' +
        '<span class="metrica-icone">' + icone + "</span>" +
        "<span><span class=\"metrica-numero\">" + limparTexto(valor) + "</span>" +
        '<span class="metrica-rotulo">' + rotulo + "</span></span></div>";
}

function montarMetricaFiltro(status, icone, valor, rotulo) {
    var classe = status === "TODOS" ? "todos" : CLASSE_DO_STATUS[status];
    var selecionada = filtroDeStatus === status ? " selecionada" : "";

    return '<button type="button" class="metrica metrica-' + classe + selecionada + '" data-filtro="' + status + '">' +
        '<span class="metrica-icone">' + icone + "</span>" +
        '<span><span class="metrica-numero">' + valor + "</span>" +
        '<span class="metrica-rotulo">' + rotulo + "</span></span></button>";
}

function contarDiferentes(lista, campo) {
    var vistos = [];

    for (var i = 0; i < lista.length; i++) {
        var valor = lista[i][campo];

        if (valor && vistos.indexOf(valor) === -1) {
            vistos.push(valor);
        }
    }

    return vistos.length;
}

function montarMetricas() {
    var html = "";

    if (telaAtual === "funcionarios") {
        var contratados = pegarListaDaTela("funcionarios");
        var folha = 0;

        for (var i = 0; i < contratados.length; i++) {
            if (typeof contratados[i].salario === "number") {
                folha = folha + contratados[i].salario;
            }
        }

        html = html + montarMetricaSimples("contratado", ICONES.pessoas, contratados.length, "Contratados");
        html = html + montarMetricaSimples("aprovado", ICONES.dinheiro, folha ? formatarSalario(folha) : "—", "Folha mensal");
        html = html + montarMetricaSimples("todos", ICONES.predio, contarDiferentes(contratados, "departamento"), "Departamentos");
        html = html + montarMetricaSimples("analise", ICONES.local, contarDiferentes(contratados, "cidade"), "Cidades");
    } else {
        html = html + montarMetricaFiltro("TODOS", ICONES.lupa, pegarListaDaTela("candidatos").length, "Todos no processo");

        for (var j = 0; j < STATUS_DE_CANDIDATO.length; j++) {
            var status = STATUS_DE_CANDIDATO[j];
            html = html + montarMetricaFiltro(status, ICONE_DO_STATUS[status], contarStatus(status), NOMES_DOS_STATUS[status]);
        }
    }

    painelDeMetricas.innerHTML = html;
}

function montarCartao(funcionario) {
    var foto = pegarFoto(funcionario.id);
    var avatar = foto ? '<img src="' + limparTexto(foto) + '" alt="">' : pegarIniciais(funcionario.nome);
    var nomeDoStatus = NOMES_DOS_STATUS[funcionario.status] || "Sem status";
    var departamento = funcionario.departamento ? '<span class="chip">' + limparTexto(funcionario.departamento) + "</span>" : "";

    return '<article class="cartao">' +
        '<div class="cartao-topo">' +
        '<div class="avatar">' + avatar + "</div>" +
        '<div class="cartao-info">' +
        '<h3 class="cartao-nome">' + limparTexto(funcionario.nome) + "</h3>" +
        '<p class="cartao-cargo">' + limparTexto(funcionario.cargo || "—") + "</p>" +
        "</div>" +
        '<div class="menu-status">' +
        '<button class="etiqueta ' + funcionario.status + '" type="button" data-status-menu="' + funcionario.id + '">' + nomeDoStatus + "</button>" +
        "</div></div>" +
        '<div class="chips">' + departamento + '<span class="chip">ID ' + funcionario.id + "</span></div>" +
        '<div class="cartao-dados">' +
        "<div>" + ICONES.email + "<span>" + limparTexto(funcionario.email || "—") + "</span></div>" +
        "<div>" + ICONES.telefone + "<span>" + limparTexto(formatarTelefone(funcionario.telefone)) + "</span></div>" +
        "<div>" + ICONES.local + "<span>" + limparTexto(funcionario.cidade || "—") + "</span></div>" +
        "</div>" +
        '<div class="cartao-rodape">' +
        '<span class="salario">' + formatarSalario(funcionario.salario) + "<small>Salário</small></span>" +
        '<div class="cartao-acoes">' +
        '<button class="icone" type="button" data-editar="' + funcionario.id + '" title="Editar">' + ICONES.lapis + "</button>" +
        '<button class="icone" type="button" data-excluir="' + funcionario.id + '" title="Excluir">' + ICONES.lixo + "</button>" +
        "</div></div></article>";
}

function montarCartaoDeExemplo() {
    var status = telaAtual === "funcionarios" ? "CONTRATADO" : "EM_ANALISE";

    return '<article class="cartao exemplo">' +
        '<span class="faixa-exemplo">Exemplo de exibição</span>' +
        '<div class="cartao-topo">' +
        '<div class="avatar">AS</div>' +
        '<div class="cartao-info">' +
        '<h3 class="cartao-nome">Nome da pessoa</h3>' +
        '<p class="cartao-cargo">Cargo</p>' +
        "</div>" +
        '<span class="etiqueta ' + status + '" style="cursor:default">' + NOMES_DOS_STATUS[status] + "</span>" +
        "</div>" +
        '<div class="chips"><span class="chip">Departamento</span><span class="chip">ID</span></div>' +
        '<div class="cartao-dados">' +
        "<div>" + ICONES.email + "<span>email@empresa.com</span></div>" +
        "<div>" + ICONES.telefone + "<span>(00) 00000-0000</span></div>" +
        "<div>" + ICONES.local + "<span>Cidade</span></div>" +
        "</div>" +
        '<div class="cartao-rodape">' +
        '<span class="salario">R$ 0.000<small>Salário</small></span>' +
        '<div class="cartao-acoes"><button class="icone" type="button" disabled>' + ICONES.lapis + "</button></div>" +
        "</div>" +
        '<p class="exemplo-nota">ATENÇÃO - Cartão de exemplo (mockado). não vem da API. Cada registro cadastrado no back-end aparece exatamente neste formato.</p>' +
        "</article>";
}

function montarMensagemVazia() {
    if (apiFalhou) {
        return '<div class="vazio"><strong>Nada carregado ainda</strong>Assim que a API responder, os cartões aparecem aqui.</div>';
    }

    if (pegarListaDaTela(telaAtual).length === 0) {
        if (telaAtual === "funcionarios") {
            return '<div class="vazio"><strong>Nenhum funcionário contratado</strong>Ninguém na lista da API está com status CONTRATADO. Marque um candidato como contratado pela etiqueta do cartão.</div>';
        }

        return '<div class="vazio"><strong>Nenhum candidato no processo</strong>Cadastre o primeiro candidato pelo botão “Novo candidato”.</div>';
    }

    return '<div class="vazio"><strong>Nada encontrado</strong>Ajuste a busca ou escolha outro status.</div>';
}

function desenharTela() {
    if (telaAtual === "funcionarios") {
        
        pegar("tela-titulo").textContent = "Empregados";
        pegar("tela-descricao").textContent = "Gerenciamento de funcionários já ativos na empresa. Caso mude o status de Contratado para outro, o funcionário em questão irá para a tela de Candidatos.";
        pegar("secao-titulo").textContent = "Funcionários contratados";
        pegar("rotulo-novo").textContent = "Novo funcionário";
    } else {
        pegar("tela-sobretitulo").textContent = "";
        pegar("tela-titulo").textContent = "Candidatos";
        pegar("tela-descricao").textContent = "Pessoas que ainda estão no processo. Elas podem estar em análise, aprovado ou reprovado. Ao marcar como contratado, a pessoa passa para a tela de funcionários.";
        pegar("secao-titulo").textContent = filtroDeStatus === "TODOS" ? "Candidatos no processo" : NOMES_DOS_STATUS[filtroDeStatus];
        pegar("rotulo-novo").textContent = "Novo candidato";
    }

    montarMenuLateral();
    montarMetricas();

    if (carregando) {
        grade.innerHTML = '<div class="esqueleto"></div><div class="esqueleto"></div><div class="esqueleto"></div>';
        contador.textContent = "";
        return;
    }

    var lista = aplicarFiltros();
    var html = "";

    if (lista.length === 0) {
        html = montarMensagemVazia();
        contador.textContent = "";
    } else {
        for (var i = 0; i < lista.length; i++) {
            html = html + montarCartao(lista[i]);
        }

        contador.textContent = lista.length === 1 ? "1 registro vindo da API" : lista.length + " registros vindos da API";
    }

    grade.innerHTML = html + montarCartaoDeExemplo();
}

function carregarLista() {
    carregando = true;
    desenharTela();

    listarFuncionarios()
        .then(function (lista) {
            listaDaApi = lista || [];
            apiFalhou = false;
            avisoDeErro.hidden = true;
            mostrarConexao("online", "API conectada");
        })
        .catch(function (erro) {
            listaDaApi = [];
            apiFalhou = true;
            mostrarConexao("offline", "API offline");
            avisoDeErro.hidden = false;
            avisoDeErro.innerHTML = "<div><strong>Não foi possível falar com o back-end</strong>" +
                limparTexto(erro.message) + " — suba o Spring Boot e recarregue. Endpoint esperado: <code>" + API_URL + "</code></div>" +
                '<button class="botao pequeno" type="button" id="recarregar">Tentar de novo</button>';
        })
        .then(function () {
            carregando = false;
            desenharTela();
        });
}

function trocarTela(tela) {
    telaAtual = tela;
    filtroDeStatus = "TODOS";
    desenharTela();
}

function marcarStatusNoFormulario(status) {
    formulario.status.value = status;
    var botoes = caixaDeStatus.querySelectorAll("button");

    for (var i = 0; i < botoes.length; i++) {
        if (botoes[i].getAttribute("data-status") === status) {
            botoes[i].classList.add("ativo");
        } else {
            botoes[i].classList.remove("ativo");
        }
    }
}

function mostrarFotoNoFormulario(imagem) {
    fotoDoFormulario = imagem || null;
    previaDaFoto.hidden = !imagem;
    iconeDaFoto.hidden = !!imagem;
    botaoRemoverFoto.hidden = !imagem;

    if (imagem) {
        previaDaFoto.src = imagem;
    }
}

function abrirFormularioVazio() {
    idEmEdicao = null;
    formulario.reset();
    erroDoFormulario.hidden = true;
    mostrarFotoNoFormulario(null);
    marcarStatusNoFormulario(telaAtual === "funcionarios" ? "CONTRATADO" : "EM_ANALISE");

    pegar("modal-sobretitulo").textContent = " ";
    pegar("modal-titulo").textContent = telaAtual === "funcionarios" ? "Novo funcionário" : "Novo candidato";
    botaoSalvar.textContent = "Salvar cadastro";
    modal.hidden = false;
    formulario.nome.focus();
}

function abrirFormularioParaEditar(funcionario) {
    idEmEdicao = funcionario.id;
    formulario.reset();
    erroDoFormulario.hidden = true;
    mostrarFotoNoFormulario(pegarFoto(funcionario.id));
    marcarStatusNoFormulario(funcionario.status || "EM_ANALISE");

    formulario.nome.value = funcionario.nome || "";
    formulario.email.value = funcionario.email || "";
    formulario.telefone.value = funcionario.telefone || "";
    formulario.cargo.value = funcionario.cargo || "";
    formulario.departamento.value = funcionario.departamento || "";
    formulario.cidade.value = funcionario.cidade || "";
    formulario.salario.value = funcionario.salario === null || funcionario.salario === undefined ? "" : funcionario.salario;

    pegar("modal-sobretitulo").textContent = "  " + funcionario.id;
    pegar("modal-titulo").textContent = funcionario.nome;
    botaoSalvar.textContent = "Salvar alterações";
    modal.hidden = false;
    formulario.nome.focus();
}

function fecharFormulario() {
    modal.hidden = true;
    idEmEdicao = null;
}

function salvarFormulario(evento) {
    evento.preventDefault();

    var funcionario = {
        nome: formulario.nome.value.trim(),
        email: formulario.email.value.trim(),
        telefone: formulario.telefone.value.trim() || null,
        cargo: formulario.cargo.value.trim(),
        departamento: formulario.departamento.value.trim() || null,
        salario: formulario.salario.value ? Number(formulario.salario.value) : null,
        cidade: formulario.cidade.value.trim() || null,
        status: formulario.status.value
    };

    if (!funcionario.nome || !funcionario.email || !funcionario.cargo) {
        erroDoFormulario.hidden = false;
        erroDoFormulario.textContent = "Nome, e-mail e cargo são obrigatórios.";
        return;
    }

    botaoSalvar.disabled = true;
    erroDoFormulario.hidden = true;

    var envio = idEmEdicao ? atualizarFuncionario(idEmEdicao, funcionario) : cadastrarFuncionario(funcionario);

    envio
        .then(function (salvo) {
            guardarFoto(salvo.id, fotoDoFormulario);
            mostrarAviso(idEmEdicao ? "Cadastro atualizado." : "Cadastro criado.", "ok");
            telaAtual = funcionario.status === "CONTRATADO" ? "funcionarios" : "candidatos";
            filtroDeStatus = "TODOS";
            botaoSalvar.disabled = false;
            fecharFormulario();
            carregarLista();
        })
        .catch(function (erro) {
            botaoSalvar.disabled = false;
            erroDoFormulario.hidden = false;
            erroDoFormulario.textContent = erro.message;
        });
}

function editarFuncionario(id) {
    buscarFuncionarioPorId(id)
        .then(function (funcionario) {
            abrirFormularioParaEditar(funcionario);
        })
        .catch(function (erro) {
            mostrarAviso(erro.message, "erro");
        });
}

function trocarStatus(id, status) {
    atualizarParcial(id, { status: status })
        .then(function () {
            mostrarAviso("Status alterado para " + NOMES_DOS_STATUS[status].toLowerCase() + ".", "ok");
            carregarLista();
        })
        .catch(function (erro) {
            mostrarAviso(erro.message, "erro");
        });
}

function apagarFuncionario(botao, id) {
    if (botao.getAttribute("data-confirmar") !== "1") {
        botao.setAttribute("data-confirmar", "1");
        botao.style.background = "var(--vermelho-suave)";
        botao.style.color = "var(--vermelho)";
        botao.title = "Clique de novo para confirmar";

        setTimeout(function () {
            botao.removeAttribute("data-confirmar");
            botao.style.background = "";
            botao.style.color = "";
            botao.title = "Excluir";
        }, 2600);

        return;
    }

    excluirFuncionario(id)
        .then(function () {
            guardarFoto(id, null);
            mostrarAviso("Registro removido.", "ok");
            carregarLista();
        })
        .catch(function (erro) {
            mostrarAviso(erro.message, "erro");
        });
}

function abrirMenuDeStatus(botao, id) {
    fecharMenusDeStatus();

    var menu = document.createElement("div");
    menu.className = "menu-status-lista";
    var html = "";

    for (var status in NOMES_DOS_STATUS) {
        html = html + '<button type="button" data-novo-status="' + status + '">' + NOMES_DOS_STATUS[status] + "</button>";
    }

    menu.innerHTML = html;
    botao.parentElement.appendChild(menu);

    menu.addEventListener("click", function (evento) {
        var opcao = evento.target.closest("[data-novo-status]");

        if (opcao) {
            trocarStatus(Number(id), opcao.getAttribute("data-novo-status"));
        }
    });
}

function fecharMenusDeStatus() {
    var menus = document.querySelectorAll(".menu-status-lista");

    for (var i = 0; i < menus.length; i++) {
        menus[i].remove();
    }
}

function lerImagem(arquivo) {
    if (!arquivo) {
        return;
    }

    if (arquivo.type.indexOf("image/") !== 0) {
        mostrarAviso("Envie um arquivo de imagem.", "erro");
        return;
    }

    if (arquivo.size > 2 * 1024 * 1024) {
        mostrarAviso("Imagem maior que 2 MB.", "erro");
        return;
    }

    var leitor = new FileReader();

    leitor.onload = function () {
        mostrarFotoNoFormulario(leitor.result);
    };

    leitor.readAsDataURL(arquivo);
}

function montarBotoesDeStatus() {
    var html = "";

    for (var status in NOMES_DOS_STATUS) {
        html = html + '<button type="button" data-status="' + status + '">' + NOMES_DOS_STATUS[status] + "</button>";
    }

    caixaDeStatus.innerHTML = html;
}

document.addEventListener("click", function (evento) {
    var alvo = evento.target;

    if (alvo.closest("[data-abrir-cadastro]")) {
        abrirFormularioVazio();
        return;
    }

    var aba = alvo.closest("[data-tela]");
    if (aba) {
        trocarTela(aba.getAttribute("data-tela"));
        return;
    }

    var filtro = alvo.closest("[data-filtro]");
    if (filtro) {
        filtroDeStatus = filtro.getAttribute("data-filtro");
        desenharTela();
        return;
    }

    var botaoEditar = alvo.closest("[data-editar]");
    if (botaoEditar) {
        editarFuncionario(Number(botaoEditar.getAttribute("data-editar")));
        return;
    }

    var botaoExcluir = alvo.closest("[data-excluir]");
    if (botaoExcluir) {
        apagarFuncionario(botaoExcluir, Number(botaoExcluir.getAttribute("data-excluir")));
        return;
    }

    var botaoStatus = alvo.closest("[data-status-menu]");
    if (botaoStatus) {
        abrirMenuDeStatus(botaoStatus, botaoStatus.getAttribute("data-status-menu"));
        return;
    }

    if (!alvo.closest(".menu-status")) {
        fecharMenusDeStatus();
    }

    if (alvo.closest("#atualizar") || alvo.closest("#recarregar")) {
        carregarLista();
        return;
    }

    if (alvo === modal) {
        fecharFormulario();
    }
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        fecharMenusDeStatus();
        fecharFormulario();
    }
});

pegar("busca").addEventListener("input", function (evento) {
    textoDaBusca = evento.target.value;
    desenharTela();
});

caixaDeStatus.addEventListener("click", function (evento) {
    var botao = evento.target.closest("[data-status]");

    if (botao) {
        marcarStatusNoFormulario(botao.getAttribute("data-status"));
    }
});

formulario.addEventListener("submit", salvarFormulario);
pegar("cancelar").addEventListener("click", fecharFormulario);
pegar("fechar-modal").addEventListener("click", fecharFormulario);

campoDeFoto.addEventListener("change", function (evento) {
    lerImagem(evento.target.files[0]);
});

areaDaFoto.addEventListener("dragover", function (evento) {
    evento.preventDefault();
    areaDaFoto.classList.add("arrastando");
});

areaDaFoto.addEventListener("dragleave", function () {
    areaDaFoto.classList.remove("arrastando");
});

areaDaFoto.addEventListener("drop", function (evento) {
    evento.preventDefault();
    areaDaFoto.classList.remove("arrastando");
    lerImagem(evento.dataTransfer.files[0]);
});

botaoRemoverFoto.addEventListener("click", function () {
    campoDeFoto.value = "";
    mostrarFotoNoFormulario(null);
});

montarBotoesDeStatus();
mostrarConexao("", "Conectando à API…");
carregarLista();
