package com.example.rh.service;

import com.example.rh.model.Funcionario;
import com.example.rh.repository.FuncionarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FuncionarioService {
    private FuncionarioRepository repository;

    public FuncionarioService(FuncionarioRepository repository) {
        this.repository = repository;
    }

    public List<Funcionario> listarTodos() {
        return repository.buscarTodos();
    }

    public Funcionario buscarPorId(Long id) {
        return repository.buscarPorId(id);
    }

    private void validarStatus(String status) {
        if (status != null && !status.equals("EM_ANALISE") && !status.equals("APROVADO") && !status.equals("REPROVADO") && !status.equals("CONTRATADO")) {
            
            throw new IllegalArgumentException("Status inválido! Use apenas: EM_ANALISE, APROVADO, REPROVADO ou CONTRATADO.");
        }
    }

    public Funcionario cadastrar(Funcionario funcionario) {

        if (funcionario.getNome() == null || funcionario.getEmail() == null || funcionario.getCargo() == null) {

            throw new IllegalArgumentException("Nome, e-mail e cargo são obrigatórios.");
        }

        if (funcionario.getStatus() == null) {

            funcionario.setStatus("EM_ANALISE");
        } else {
            validarStatus(funcionario.getStatus());
        }

        return repository.salvar(funcionario);
    }

    public Funcionario atualizarCompleto(Long id, Funcionario novosDados) {

        Funcionario existente = repository.buscarPorId(id);

        if (existente == null) {
            throw new IllegalArgumentException("Funcionário inexistente na base de dados atual da empresa!");
        }

        if (novosDados.getStatus() == null) {
        novosDados.setStatus("EM_ANALISE");
        } else {
            validarStatus(novosDados.getStatus()); 
        }
        
        novosDados.setId(id); 
        return repository.salvar(novosDados);
    }

    public Funcionario atualizarParcial(Long id, Funcionario novosDados) {

        Funcionario existente = repository.buscarPorId(id);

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

        return repository.salvar(existente);
    }

    public boolean deletar(Long id) {
        return repository.deletarPorId(id);
    }
}