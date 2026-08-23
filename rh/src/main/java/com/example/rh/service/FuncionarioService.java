package com.example.rh.service;

import com.example.rh.model.Funcionario;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class FuncionarioService {

    private final List<Funcionario> funcionarios = new ArrayList<>();
    private Long proximoId = 1L;

    public FuncionarioService() {
        funcionarios.add(new Funcionario(proximoId++, "Ana Silva", "ana.silva@email.com", "11999998888", "Desenvolvedora", "Tecnologia", 7500.0, "São Paulo", "APROVADO"));
        funcionarios.add(new Funcionario(proximoId++, "Rafael Souza", "rafael.souza@email.com", "11988887777", "Analista", "RH", 5000.0, "Rio de Janeiro", "EM_ANALISE"));
    }

    public List<Funcionario> listarTodos() {
        return funcionarios;
    }

    public Funcionario buscarPorId(Long id) {
        for (Funcionario f : funcionarios) {
            if (f.getId().equals(id)) {
                return f; 
            }
        }
        return null; 
    }
    

    private void validarStatus(String status) {
        if (status != null && !status.equals("EM_ANALISE") && !status.equals("APROVADO") 
                && !status.equals("REPROVADO") && !status.equals("CONTRATADO")) {
            throw new IllegalArgumentException("Status inválido! Use apenas: EM_ANALISE, APROVADO, REPROVADO ou CONTRATADO.");
        }
    }

    public Funcionario cadastrar(Funcionario funcionario) {
        if (funcionario.getNome() == null || funcionario.getEmail() == null || funcionario.getCargo() == null) {
            throw new IllegalArgumentException("Nome, e-mail e cargo são obrigatórios.");
        }

        String statusFinal = funcionario.getStatus();

        if (statusFinal == null) {
            statusFinal = "EM_ANALISE";
        } else {
            validarStatus(statusFinal);
        }

        Funcionario novo = new Funcionario(
                proximoId++,
                funcionario.getNome(),
                funcionario.getEmail(),
                funcionario.getTelefone(),
                funcionario.getCargo(),
                funcionario.getDepartamento(),
                funcionario.getSalario(),
                funcionario.getCidade(),
                statusFinal
        );

        funcionarios.add(novo);
        return novo;
    }

    public Funcionario atualizarCompleto(Long id, Funcionario novosDados) {

        Funcionario existente = buscarPorId(id);

        if (existente == null) {
            throw new IllegalArgumentException("Funcionário inexistente na base de dados atual da empresa!");
        }

        String statusFinal = novosDados.getStatus();

        if (statusFinal == null) {
            statusFinal = "EM_ANALISE";
        } else {
            validarStatus(statusFinal);
        }

        Funcionario atualizado = new Funcionario(
                id,
                novosDados.getNome(),
                novosDados.getEmail(),
                novosDados.getTelefone(),
                novosDados.getCargo(),
                novosDados.getDepartamento(),
                novosDados.getSalario(),
                novosDados.getCidade(),
                statusFinal
        );

        int index = funcionarios.indexOf(existente);
        funcionarios.set(index, atualizado);
        return atualizado;
    }

   public Funcionario atualizarParcial(Long id, Funcionario novosDados) {

    Funcionario existente = buscarPorId(id);

    if (existente == null) {
        throw new IllegalArgumentException("Funcionário inexistente na base de dados atual da empresa!");
    }

    if (novosDados.getNome() != null) {
        existente.setNome(novosDados.getNome());
    }

    if (novosDados.getEmail() != null) {
        existente.setEmail(novosDados.getEmail());
    }

    if (novosDados.getTelefone() != null) {
        existente.setTelefone(novosDados.getTelefone());
    }

    if (novosDados.getCargo() != null) {
        existente.setCargo(novosDados.getCargo());
    }

    if (novosDados.getDepartamento() != null) { 
        existente.setDepartamento(novosDados.getDepartamento());
    }

    if (novosDados.getSalario() != null) {
        existente.setSalario(novosDados.getSalario());
    }

    if (novosDados.getCidade() != null) {
        existente.setCidade(novosDados.getCidade());
    }

    if (novosDados.getStatus() != null) {
        validarStatus(novosDados.getStatus());
        existente.setStatus(novosDados.getStatus());
    }

    return existente;
}

    public boolean deletar(Long id) {

        Funcionario existente = buscarPorId(id);

        if (existente != null) {
            return funcionarios.remove(existente);
        }
        return false;
    }
}