var API_URL = "http://localhost:8081/funcionarios";

function pedirParaApi(caminho, metodo, dados) {
    var opcoes = { method: metodo };

    if (dados) {
        opcoes.headers = { "Content-Type": "application/json" };
        opcoes.body = JSON.stringify(dados);
    }

    return fetch(API_URL + caminho, opcoes).then(lerResposta);
}

function lerResposta(resposta) {
    return resposta.text().then(function (texto) {
        var corpo = null;

        if (texto) {
            try {
                corpo = JSON.parse(texto);
            } catch (erro) {
                corpo = texto;
            }
        }

        if (resposta.ok) {
            return corpo;
        }

        throw new Error(textoDoErro(corpo, resposta.status));
    });
}

function textoDoErro(corpo, status) {
    if (typeof corpo === "string" && corpo !== "" && corpo.charAt(0) !== "<") {
        return corpo;
    }

    if (corpo && corpo.message) {
        return corpo.message;
    }

    if (status === 404) {
        return "Funcionário não encontrado na API.";
    }

    if (status === 400) {
        return "A API recusou os dados enviados.";
    }

    return "A API respondeu com erro " + status + ". Confira o console do Spring.";
}

function listarFuncionarios() {
    return pedirParaApi("", "GET");
}

function buscarFuncionarioPorId(id) {
    return pedirParaApi("/" + id, "GET");
}

function cadastrarFuncionario(funcionario) {
    return pedirParaApi("", "POST", funcionario);
}

function atualizarFuncionario(id, funcionario) {
    return pedirParaApi("/" + id, "PUT", funcionario);
}

function atualizarParcial(id, campos) {
    return pedirParaApi("/" + id, "PATCH", campos);
}

function excluirFuncionario(id) {
    return pedirParaApi("/" + id, "DELETE");
}
